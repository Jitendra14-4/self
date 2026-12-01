"""
==============================================================================
MAKRO // DEVELOPER PLATFORM CORE (app.py)
Jitendra Kumar Jena — Python Full-Stack Developer & Quality Analyst
Backend: Python 3.14 + Flask 3.1 REST API + SQLite Relational Database
==============================================================================
"""

import os
import re
import html
import logging
from flask import Flask, render_template, request, jsonify, send_from_directory, abort
import database

logging.basicConfig(
    level=logging.INFO,
    format='[%(asctime)s] MAKRO-SYS %(levelname)s: %(message)s'
)

BASE_DIR = os.path.abspath(os.path.dirname(__file__))
TEMPLATES_DIR = os.path.join(BASE_DIR, 'templates')
STATIC_DIR = os.path.join(BASE_DIR, 'static')

app = Flask(
    __name__,
    template_folder=TEMPLATES_DIR,
    static_folder=STATIC_DIR
)
app.config['SECRET_KEY'] = os.environ.get('SECRET_KEY', 'makro-jena-sec-key-2026')
app.config['MAX_CONTENT_LENGTH'] = 2 * 1024 * 1024

with app.app_context():
    database.init_db()
    logging.info("Makro Relational Core & SQLite Database Online.")

EMAIL_REGEX = re.compile(r'^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$')


@app.after_request
def add_security_headers(response):
    response.headers['X-Content-Type-Options'] = 'nosniff'
    response.headers['X-Frame-Options'] = 'SAMEORIGIN'
    response.headers['X-XSS-Protection'] = '1; mode=block'
    return response


@app.route('/')
def index():
    """Renders the Makro-designed Developer & QA Portfolio."""
    all_projects = database.get_all_projects()
    featured_projects = database.get_featured_projects(limit=4)

    profile_data = {
        'name': 'Jitendra Kumar Jena',
        'title': 'Python Full-Stack Developer & Quality Analyst',
        'sub_headline': 'AI Systems, Enterprise QA & Resilient Backend Engineering',
        'location': 'Kendrapara, Odisha, India',
        'email': 'jitendrax144@gmail.com',
        'phone': '+91-9348896398',
        'github': 'https://github.com/Jitendra14-4',
        'linkedin': 'https://www.linkedin.com/in/jitendrax144/',
        'summary': (
            "Detail-oriented IT professional with 2 years of experience in Quality Analysis, "
            "validating government-scale systems (Government Paddy Management System at RMC Govt.), "
            "combined with proven Python Full-Stack development (Django, Flask, REST APIs) and "
            "modern AI engineering including Retrieval-Augmented Generation (RAG) with 90% test accuracy."
        ),
        'metrics': [
            {'value': '2+ Yrs', 'label': 'ENTERPRISE QA', 'sub': 'RMC Govt. Paddy System'},
            {'value': '90%', 'label': 'RAG ACCURACY', 'sub': 'Vector Embeddings Cache'},
            {'value': '8.00', 'label': 'CGPA / 10', 'sub': 'B.Tech Computer Science'},
            {'value': '100%', 'label': 'INTEGRITY TESTED', 'sub': 'Zero Transaction Bugs'}
        ]
    }

    return render_template(
        'index.html',
        profile=profile_data,
        projects=all_projects,
        featured_projects=featured_projects
    )


@app.route('/api/contact', methods=['POST'])
def submit_contact():
    """REST API endpoint to process contact form submissions asynchronously."""
    if request.is_json:
        data = request.get_json() or {}
    else:
        data = request.form.to_dict() or {}

    # Anti-spam honeypot
    honeypot = data.get('website', '').strip() or data.get('honeypot', '').strip()
    if honeypot:
        logging.warning(f"Inbound spam trapped by Makro Filter. IP: {request.remote_addr}")
        return jsonify({
            'status': 'success',
            'message': 'Message verified and archived.',
            'id': 'SPAM-FILTERED'
        }), 200

    name = html.escape(data.get('name', '').strip())
    email = data.get('email', '').strip().lower()
    phone = html.escape(data.get('phone', '').strip())
    subject = html.escape(data.get('subject', '').strip())
    message = html.escape(data.get('message', '').strip())

    errors = []
    if not name or len(name) < 2:
        errors.append("Contact name is required (minimum 2 characters).")
    elif len(name) > 100:
        errors.append("Name cannot exceed 100 characters.")

    if not email or not EMAIL_REGEX.match(email):
        errors.append("Valid email address is required.")

    if phone and len(phone) > 30:
        errors.append("Phone parameter cannot exceed 30 characters.")

    if not subject or len(subject) < 3:
        errors.append("Subject is required (minimum 3 characters).")
    elif len(subject) > 200:
        errors.append("Subject cannot exceed 200 characters.")

    if not message or len(message) < 10:
        errors.append("Message is required (minimum 10 characters).")
    elif len(message) > 4000:
        errors.append("Message cannot exceed 4000 characters.")

    if errors:
        return jsonify({
            'status': 'error',
            'message': 'Validation failed. Please correct the highlighted fields.',
            'errors': errors
        }), 400

    try:
        saved_record = database.save_contact(
            name=name,
            email=email,
            phone=phone,
            subject=subject,
            message=message
        )
        logging.info(f"New inquiry logged: {saved_record['id']} from {email}")

        return jsonify({
            'status': 'success',
            'message': f"Thank you, {name}! Your message has been received and saved into the database.",
            'submission_id': saved_record['id'],
            'created_at': saved_record['created_at']
        }), 200

    except Exception as e:
        logging.error(f"Contact handler error: {str(e)}")
        return jsonify({
            'status': 'error',
            'message': "Internal server error. Please reach out directly to jitendrax144@gmail.com."
        }), 500


@app.route('/api/contacts', methods=['GET'])
def list_contacts():
    """API endpoint to inspect stored messages (for verification & recruiters)."""
    limit = request.args.get('limit', default=50, type=int)
    contacts = database.get_all_contacts(limit=limit)
    return jsonify({
        'status': 'success',
        'count': len(contacts),
        'contacts': contacts
    }), 200


@app.route('/api/projects', methods=['GET'])
def list_projects():
    """REST API returning projects JSON."""
    category = request.args.get('category', default=None, type=str)
    projects = database.get_all_projects(category=category)
    return jsonify({
        'status': 'success',
        'count': len(projects),
        'projects': projects
    }), 200


@app.route('/download-resume')
def download_resume():
    """Serves Jitendra's official PDF resume."""
    docs_dir = os.path.join(STATIC_DIR, 'docs')
    filename = 'Jitendra_Jena_Resume.pdf'
    filepath = os.path.join(docs_dir, filename)

    if not os.path.exists(filepath):
        abort(404, description="Resume file not found.")

    return send_from_directory(
        docs_dir,
        filename,
        as_attachment=True,
        download_name='Jitendra_Kumar_Jena_Resume.pdf',
        mimetype='application/pdf'
    )


@app.route('/api/health')
def health_check():
    """Diagnostic health check."""
    return jsonify({
        'status': 'operational',
        'system': 'MAKRO-PLATFORM',
        'profile': 'Jitendra Kumar Jena',
        'database': 'connected',
        'contacts_count': len(database.get_all_contacts()),
        'projects_count': len(database.get_all_projects()),
        'python_version': '3.14.6',
        'framework': 'Flask 3.1.3'
    }), 200


@app.errorhandler(404)
def not_found_error(error):
    if request.path.startswith('/api/'):
        return jsonify({'status': 'error', 'message': 'Endpoint not found'}), 404
    return render_template('index.html', error_message="Page not found."), 404


if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    print(f"\n=======================================================")
    print(f"  MAKRO PORTFOLIO ENGINE ONLINE")
    print(f"  Jitendra Kumar Jena: http://127.0.0.1:{port}")
    print(f"=======================================================\n")
    app.run(host='0.0.0.0', port=port, debug=True)
