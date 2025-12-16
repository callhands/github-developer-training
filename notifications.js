class EmailNotification {
  send(recipient, subject, body) {
    console.log(`Sending email to ${recipient}: ${subject}`);
  }
}

module.exports = EmailNotification;
