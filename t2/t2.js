'use strict';

const userData = {
  name: 'Pekka Pouta',
  job: 'Meteorologi',
};

const options = {
  method: 'POST',
  headers: {
    'x-api-key': 'reqres-free-v1',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify(userData),
};

async function postData() {
  const url = 'https://reqres.in/api/users';

  try {
    const response = await fetch(url, options);

    if (response.ok) {
      const data = await response.json();
      console.log('Vastausdata:', data);
    } else {
      console.error('Pyyntö epäonnistui statuksella:', response.status);
    }
  } catch (error) {
    console.error('Virhe:', error);
  }
}
postData();
