import { getAuth } from "firebase/auth";

document.getElementById('sendEmailButton').addEventListener('click', async () => {
  const auth = getAuth();
  const user = auth.currentUser;

  if (!user) {
    alert('You must be logged in to send an email!');
    return;
  }

  try {
    // Get the user's ID token
    const idToken = await user.getIdToken();

    // Send the ID token to the backend
    const response = await fetch('http://localhost:5000/send-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idToken }),
    });

    if (response.ok) {
      const data = await response.json();
      alert(data.message);
    } else {
      const errorData = await response.json();
      alert(`Failed to send email: ${errorData.message}`);
    }
  } catch (error) {
    console.error('Error:', error);
    alert('An error occurred while sending the email.');
  }
});
