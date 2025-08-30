'use strict';

const options = {
  headers: {
    'x-api-key': 'reqres-free-v1',
  },
};

async function fetchData() {
  const url = 'https://reqres.in/api/users/1';

  try {
    const response = await fetch(url, options);

    if (response.ok) {
      const data = await response.json();
      console.log('Dataa tulee:', data);
    } else {
      console.error('Pyyntö epäonnistui statuksella:', response.status);
    }
  } catch (error) {
    console.error('Virhe:', error);
  }
}

fetchData();
