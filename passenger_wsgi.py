import os
import site
import sys
import traceback

# ── Project root (works on any cPanel user/directory) ───────────────────
APP_DIR = os.path.dirname(os.path.abspath(__file__))
if APP_DIR not in sys.path:
    sys.path.insert(0, APP_DIR)


def _load_env_file(env_path):
    """Load key=value pairs from .env without overriding existing env vars."""
    if not os.path.isfile(env_path):
        return
    try:
        with open(env_path, 'r', encoding='utf-8') as f:
            for raw_line in f:
                line = raw_line.strip()
                if not line or line.startswith('#') or '=' not in line:
                    continue
                if line.startswith('export '):
                    line = line[7:].strip()
                key, val = line.split('=', 1)
                key = key.strip()
                val = val.strip().strip('"').strip("'")
                if key:
                    os.environ.setdefault(key, val)
    except OSError:
        pass


def _activate_virtualenv():
    """Activate the cPanel virtualenv if LSWSGI/Passenger didn't already."""
    if sys.prefix != getattr(sys, 'base_prefix', sys.prefix):
        return

    candidates = []
    env_venv = os.environ.get('VIRTUAL_ENV')
    if env_venv:
        candidates.append(env_venv)

    # Standard cPanel layout: /home/<user>/<app_rel> -> /home/<user>/virtualenv/<app_rel>/<pyver>
    parts = os.path.normpath(APP_DIR).split(os.sep)
    py_ver = f'{sys.version_info.major}.{sys.version_info.minor}'
    if len(parts) >= 4 and parts[1] == 'home':
        home_dir = os.sep.join(parts[:3])
        app_rel = os.path.join(*parts[3:])
        candidates.append(os.path.join(home_dir, 'virtualenv', app_rel, py_ver))
        candidates.append(os.path.join(home_dir, 'virtualenv', parts[3], py_ver))

    candidates.append(os.path.join(APP_DIR, 'venv'))
    candidates.append(os.path.join(APP_DIR, 'env'))

    for venv_dir in candidates:
        if not os.path.isdir(venv_dir):
            continue
        activate_this = os.path.join(venv_dir, 'bin', 'activate_this.py')
        if os.path.exists(activate_this):
            with open(activate_this, 'r', encoding='utf-8') as f:
                exec(f.read(), {'__file__': activate_this})
            return
        site_packages = os.path.join(venv_dir, 'lib', f'python{py_ver}', 'site-packages')
        if os.path.isdir(site_packages):
            site.addsitedir(site_packages)
            return


_activate_virtualenv()
_load_env_file(os.path.join(APP_DIR, '.env'))

# ── Django WSGI ─────────────────────────────────────────────────────────
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'talent_platform.settings')
os.environ.setdefault('DEBUG', '0')

try:
    from django.core.wsgi import get_wsgi_application
    application = get_wsgi_application()
except Exception as exc:
    _error_body = (
        f'Django startup error:\n\n{exc}\n\n'
        f'Python: {sys.executable} ({sys.version})\n'
        f'APP_DIR: {APP_DIR}\n\n'
        f'--- Traceback ---\n{traceback.format_exc()}'
    ).encode('utf-8', errors='replace')

    def application(environ, start_response):
        start_response('500 Internal Server Error', [
            ('Content-Type', 'text/plain; charset=utf-8'),
            ('Content-Length', str(len(_error_body))),
        ])
        return [_error_body]
