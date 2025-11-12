function sendMessage() {
    let sender = document.getElementById('sender').value;
    let receiver = document.getElementById('receiver').value;
    let message = document.getElementById('message').value;

    fetch('send_message.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: `sender=${sender}&receiver=${receiver}&message=${message}`
    })
    .then(res => res.json())
    .then(data => {
        alert(data.message);
        document.getElementById('message').value = '';
    });
}

function getMessages() {
    let receiver = document.getElementById('inboxReceiver').value;
    fetch(`get_messages.php?receiver=${receiver}`)
    .then(res => res.json())
    .then(data => {
        let html = '';
        data.forEach(msg => {
            html += `<div class="message">
                        <div class="sender">${msg.sender}</div>
                        <div class="text">${msg.message}</div>
                        <div class="time">${msg.sent_at}</div>
                     </div>`;
        });
        document.getElementById('messages').innerHTML = html;
    });
}
