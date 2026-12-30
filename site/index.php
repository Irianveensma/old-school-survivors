<?php
// Private game page. The password is chosen on the first visit; only its hash is stored.
// Game files live in data/*.php and start with an exit line, so they can never be opened directly.
declare(strict_types=1);
const DATA = __DIR__ . '/data/';
const GUARD = "<?php exit; ?>\n";
header('X-Robots-Tag: noindex, nofollow');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: no-referrer');
$https = (($_SERVER['HTTPS'] ?? '') !== '' && $_SERVER['HTTPS'] !== 'off') || ($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https';
$local = in_array($_SERVER['REMOTE_ADDR'] ?? '', ['127.0.0.1', '::1'], true);
if (!$https && !$local) { header('Location: https://' . $_SERVER['HTTP_HOST'] . $_SERVER['REQUEST_URI'], true, 302); exit; }
session_name('game_login');
session_set_cookie_params(['lifetime' => 0, 'path' => rtrim(dirname($_SERVER['SCRIPT_NAME']), '/') . '/', 'secure' => $https, 'httponly' => true, 'samesite' => 'Lax']);
session_start();

function stored(string $name): ?string {
    $f = DATA . $name . '.php';
    if (!is_file($f)) return null;
    return substr((string) file_get_contents($f), strlen(GUARD));
}
function store(string $name, string $value): bool {
    return file_put_contents(DATA . $name . '.php', GUARD . $value, LOCK_EX) !== false;
}
$hash = stored('password');
$ok = $hash !== null && ($_SESSION['ok'] ?? '') === hash('sha256', $hash);

$msg = '';
if (!$ok && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $p = (string) ($_POST['password'] ?? '');
    if (!hash_equals($_SESSION['token'] ?? '-', (string) ($_POST['token'] ?? ''))) $msg = 'Please try again.';
    elseif ($hash === null) {
        if (strlen($p) < 8) $msg = 'Use at least 8 characters.';
        elseif (!hash_equals($p, (string) ($_POST['again'] ?? ''))) $msg = 'The passwords are not the same.';
        else {
            $new = password_hash($p, PASSWORD_DEFAULT);
            if (!store('password', $new)) $msg = 'The data folder is not writable.';
            else { session_regenerate_id(true); $_SESSION['ok'] = hash('sha256', $new); header('Location: ./'); exit; }
        }
    } else {
        $t = json_decode(stored('attempts') ?? '', true) ?: ['n' => 0, 't' => 0];
        if (time() - $t['t'] > 600) $t = ['n' => 0, 't' => time()];
        if ($t['n'] >= 10) $msg = 'Too many attempts. Wait ten minutes.';
        elseif (password_verify($p, $hash)) { store('attempts', '{"n":0,"t":0}'); session_regenerate_id(true); $_SESSION['ok'] = hash('sha256', $hash); header('Location: ./'); exit; }
        else { $t['n']++; $t['t'] = time(); store('attempts', (string) json_encode($t)); $msg = 'Wrong password.'; }
    }
}
header('Cache-Control: no-store');
if ($ok) { session_write_close(); $h = fopen(DATA . 'game.php', 'rb'); fseek($h, strlen(GUARD)); header('Content-Type: text/html; charset=utf-8'); fpassthru($h); exit; }
$_SESSION['token'] ??= bin2hex(random_bytes(16));
$first = $hash === null;
?>
<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Old School Survivors</title><style>
@font-face{font-family:rs;src:url(data:font/woff2;base64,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)}*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:#221b14;color:#fff;font:16px/20px rs,monospace;padding:16px}form{width:min(340px,100%);display:grid;gap:12px;padding:22px;background:#494034;border:2px solid;border-color:#6f6452 #211b14 #211b14 #6f6452;outline:1px solid #000}h1{font:32px/36px rs,monospace;color:#ffcf3f;margin:0 0 4px;text-align:center}label{display:grid;gap:6px;color:#ff981f}input{font:16px monospace;padding:11px;background:#1f1a14;color:#fff;border:2px solid #211b14}button{font:16px rs,monospace;padding:12px;background:#6d2417;color:#ffff00;border:2px solid;border-color:#a1523b #2c100a #2c100a #a1523b;cursor:pointer}p{margin:0;color:#ffff00}:focus-visible{outline:2px solid #ffff00}
</style></head><body><form method="post"><h1>Old School Survivors</h1>
<?php if ($msg !== '') echo '<p role="alert">' . htmlspecialchars($msg) . '</p>'; ?>
<label><?= $first ? 'Choose a password' : 'Password' ?><input type="password" name="password" required autofocus autocomplete="<?= $first ? 'new-password' : 'current-password' ?>"></label>
<?php if ($first): ?><label>Repeat password<input type="password" name="again" required autocomplete="new-password"></label><?php endif; ?>
<input type="hidden" name="token" value="<?= $_SESSION['token'] ?>"><button><?= $first ? 'Save and play' : 'Play' ?></button></form></body></html>
