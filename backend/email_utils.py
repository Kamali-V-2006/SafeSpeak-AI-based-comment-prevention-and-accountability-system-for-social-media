import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart

SENDER_EMAIL = "safespeakteams@gmail.com"
SENDER_PASSWORD = "kasvgepnouarhnvj"

def send_block_email(receiver_email, username, strike_count, block_time):
    subject = "SafeSpeak Account Temporarily Blocked"

    # Your payment page link (replace with your actual page)
    payment_url = "https://canary-salsa-29506900.figma.site"

    # HTML body
    body = f"""
<html>
  <body>
    <p>Hello <b>{username}</b>,</p>
    <p>Your SafeSpeak account has been temporarily blocked because you posted abusive comments.</p>
    <ul>
      <li>Strike Count: {strike_count}/3</li>
      <li>Cooling Time: 5 minutes</li>
      <li>You can log in again after: {block_time}</li>
    </ul>
    <p>If you wish to unlock your account immediately, you may pay the moderation fine:</p>
    <p>
      <a href="{payment_url}" style="
        display:inline-block;
        background-color:#2563EB;
        color:white;
        padding:10px 20px;
        text-decoration:none;
        border-radius:5px;
        font-weight:bold;
      ">Pay to Unlock</a>
    </p>
    <p>Please follow SafeSpeak community guidelines to maintain a respectful environment.</p>
    <p>Regards,<br>SafeSpeak Moderation Team</p>
  </body>
</html>
"""

    msg = MIMEMultipart("alternative")
    msg["From"] = SENDER_EMAIL
    msg["To"] = receiver_email
    msg["Subject"] = subject

    # Attach HTML body
    msg.attach(MIMEText(body, "html"))

    # Send email
    server = smtplib.SMTP("smtp.gmail.com", 587)
    server.starttls()
    server.login(SENDER_EMAIL, SENDER_PASSWORD)
    server.send_message(msg)
    server.quit()