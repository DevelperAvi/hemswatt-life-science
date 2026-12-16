<?php
// Receives the website enquiry form as JSON and emails it to HemsWatt.
declare(strict_types=1);

const MAILBOX = 'hemswatt@hemswatt.com';
const MAX_PER_WINDOW = 5; // enquiries per visitor
const WINDOW_SECONDS = 600;

ini_set('display_errors', '0');

function respond(int $status, array $body): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode($body);
    exit;
}

/** One visitor can only send a few enquiries in ten minutes. */
function allowed(string $ip): bool
{
    $file = sys_get_temp_dir() . '/hemswatt-enquiry-' . hash('sha256', $ip);
    $handle = @fopen($file, 'c+');
    if ($handle === false) {
        return true;
    }
    flock($handle, LOCK_EX);
    $since = time() - WINDOW_SECONDS;
    $times = array_filter(
        array_map('intval', explode(',', (string) stream_get_contents($handle))),
        fn (int $time): bool => $time > $since
    );
    $ok = count($times) < MAX_PER_WINDOW;
    if ($ok) {
        $times[] = time();
    }
    ftruncate($handle, 0);
    rewind($handle);
    fwrite($handle, implode(',', $times));
    fclose($handle);
    return $ok;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['ok' => false, 'error' => 'method']);
}

// Requiring JSON stops other websites from posting here with a plain HTML form.
if (stripos($_SERVER['CONTENT_TYPE'] ?? '', 'application/json') !== 0) {
    respond(415, ['ok' => false, 'error' => 'type']);
}

$raw = (string) file_get_contents('php://input', false, null, 0, 20001);
$data = strlen($raw) <= 20000 ? json_decode($raw, true) : null;
if (!is_array($data)) {
    respond(400, ['ok' => false, 'error' => 'body']);
}

/** Single-line value with control characters (including line breaks) removed. */
$line = function (string $key) use ($data): string {
    $value = is_string($data[$key] ?? null) ? $data[$key] : '';
    return trim((string) preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $value));
};

// Hidden field that people never see. Only bots fill it in.
if ($line('website') !== '') {
    respond(200, ['ok' => true]);
}

$type = $line('enquiryType');
$name = $line('name');
$organization = $line('organization');
$phone = $line('phone');
$email = $line('email');
$reference = $line('referenceId');
$message = is_string($data['message'] ?? null) ? trim($data['message']) : '';

$valid = strlen($name) >= 2 && strlen($name) <= 200
    && strlen($type) <= 100
    && strlen($organization) <= 300
    && strlen($phone) >= 8 && strlen($phone) <= 40
    && strlen($email) <= 254 && filter_var($email, FILTER_VALIDATE_EMAIL) !== false
    && preg_match('/^HLS-\d{6}$/', $reference) === 1
    && strlen($message) >= 10 && strlen($message) <= 15000;
if (!$valid) {
    respond(422, ['ok' => false, 'error' => 'fields']);
}

if (!allowed($_SERVER['REMOTE_ADDR'] ?? '')) {
    respond(429, ['ok' => false, 'error' => 'rate']);
}

$subject = "[$reference] $type - $name";
$body = "New enquiry from hemswatt.com\n\n"
    . "Reference: $reference\n"
    . "Type: $type\n"
    . "Name: $name\n"
    . 'Clinic / Firm: ' . ($organization !== '' ? $organization : '-') . "\n"
    . "Phone: $phone\n"
    . "Email: $email\n\n"
    . "Message:\n$message\n\n"
    . "--\nReply to this email to answer the visitor.\n";

$sent = mail(
    MAILBOX,
    '=?UTF-8?B?' . base64_encode($subject) . '?=',
    chunk_split(base64_encode($body)),
    [
        'From' => 'HemsWatt Website <' . MAILBOX . '>',
        'Reply-To' => $email,
        'MIME-Version' => '1.0',
        'Content-Type' => 'text/plain; charset=UTF-8',
        'Content-Transfer-Encoding' => 'base64',
    ],
    '-f' . MAILBOX
);

respond($sent ? 200 : 502, ['ok' => $sent]);
