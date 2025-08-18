function showMessage() {
    document.getElementById('message').textContent = 'Thanks for visiting my website!';
}

function copyPhone(e){
    e.preventDefault();
    const phone = '052-5710424';
    if(navigator.clipboard){
        navigator.clipboard.writeText(phone).then(()=>{
            alert('Phone number copied to clipboard');
        });
    } else {
        const el = document.createElement('textarea');
        el.value = phone; document.body.appendChild(el); el.select(); document.execCommand('copy'); el.remove();
        alert('Phone number copied to clipboard');
    }
}
