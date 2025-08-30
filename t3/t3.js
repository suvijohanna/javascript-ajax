'use strict';

const options = {
  headers: {
    'x-api-key': 'reqres-free-v1',
  },
};

async function fetchData() {
  const url = 'https://reqres.in/api/unknown/23';

  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      throw new Error('Pyyntö epäonnistui, status: ' + response.status);
    }
    const data = await response.json();
    console.log('Vastausdata:', data);
  } catch (error) {
    console.error('Virhe AJAX-pyynnössä:', error.message);
  }
}

fetchData();
