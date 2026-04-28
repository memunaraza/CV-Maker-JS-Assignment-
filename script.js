
var loginSec = document.getElementById('login-section');
var builderSec = document.getElementById('builder-section');

function handleLogin() {
    var user = document.getElementById('username').value;
    var pass = document.getElementById('password').value;

    if (user === "admin" && pass === "123") {
        Swal.fire({
            title: 'Welcome!', icon: 'success', background: '#18181b', color: '#fff', 
            confirmButtonColor: '#2563eb', timer: 1000, showConfirmButton: false
        }).then(function() {
            loginSec.classList.add('hidden');
            builderSec.classList.remove('hidden');
            updatePreview(); 
        });
    } else {
        Swal.fire({ icon: 'error', title: 'Fail', text: 'Admin / 123', background: '#18181b', color: '#fff' });
    }
}

function handleLogout() {
    Swal.fire({
        title: 'Logout?', icon: 'warning', showCancelButton: true,
        confirmButtonColor: '#ef4444', cancelButtonColor: '#3f3f46', background: '#18181b', color: '#fff'
    }).then(function(result) {
        if (result.isConfirmed) {
            builderSec.classList.add('hidden');
            loginSec.classList.remove('hidden');
            document.getElementById('password').value = "";
        }
    });
}

function triggerFileInput() { document.getElementById('imageInput').click(); }

function previewImage(event) {
    var reader = new FileReader();
    reader.onload = function() {
        document.getElementById('controlImgPreview').src = reader.result;
        document.getElementById('prevImg').src = reader.result;
    };
    if (event.target.files[0]) reader.readAsDataURL(event.target.files[0]);
}

function setTemplate(style, btn) {
    var preview = document.getElementById('resume-preview');
    document.querySelectorAll('.btn-template').forEach(function(b) { b.classList.remove('active-template'); });
    btn.classList.add('active-template');
    preview.classList.remove('temp-modern', 'temp-minimal');
    preview.classList.add("temp-" + style);
}

function updatePreview() {
    var name = document.getElementById('inName').value || "Your Name";
    var job = document.getElementById('inJob').value || "Your Profession";
    var about = document.getElementById('inAbout').value || "Professional summary...";
    var exp = document.getElementById('inExp').value || "Work history...";
    var skills = document.getElementById('inSkills').value || "Technical skills...";
    var lang = document.getElementById('inLang').value || "Languages known...";
    
    var color = document.getElementById('accentColor').value;
    var font = document.getElementById('fontFamily').value;

    document.getElementById('prevName').innerText = name;
    document.getElementById('prevJob').innerText = job;
    document.getElementById('prevAbout').innerText = about;
    document.getElementById('prevExp').innerText = exp;
    document.getElementById('prevSkills').innerText = skills;
    document.getElementById('prevLang').innerText = lang;
    document.getElementById('colorHex').innerText = color.toUpperCase();
    
    var preview = document.getElementById('resume-preview');
    preview.style.fontFamily = font;
    
    var titles = ['titleProfile', 'titleExp', 'titleSkills', 'titleLang'];
    titles.forEach(function(id) {
        var el = document.getElementById(id);
        if (el) {
            el.style.color = color;
            el.style.borderBottomColor = color;
        }
    });
}