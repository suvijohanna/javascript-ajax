'use strict';

const apiUrl = 'https://media1.edu.metropolia.fi/restaurant/api/v1';

const modal = document.querySelector('dialog');

async function makeRestaurantList() {
  // eslint-disable-next-line no-undef
  const restaurants = await fetchData(apiUrl + '/restaurants');

  restaurants.sort(function (a, b) {
    return a.name.localeCompare(b.name);
  });

  for (const restaurant of restaurants) {
    const rivi = document.createElement('tr');

    rivi.addEventListener('click', async function () {
      const currentHighlight = document.querySelector('.highlight');
      if (currentHighlight && currentHighlight !== rivi) {
        currentHighlight.classList.remove('highlight');
      }
      rivi.classList.add('highlight');

      if (rivi.classList.contains('highlight')) {
        // eslint-disable-next-line no-undef
        const dailyMenu = await fetchData(
          `${apiUrl}/restaurants/daily/${restaurant._id}/fi`
        );
        let coursesHTML = '';
        if (dailyMenu.courses && dailyMenu.courses.length > 0) {
          coursesHTML = dailyMenu.courses
            .map((course) => {
              return `
            <li>
              <strong>${course.name}</strong>
              - ${course.price || 'Hinta ei saatavilla'}
              ${course.diets ? `<br><small>Erityisruokavaliot: ${course.diets}</small>` : ''}
            </li>
          `;
            })
            .join('');
        } else {
          coursesHTML =
            '<li>Päivän ruokalista ei ole saatavilla tällä hetkellä.</li>';
        }
        modal.innerHTML = `
        <h3>${restaurant.name}</h3>
        <p>${restaurant.address}</p>
        <p>${restaurant.postalCode} ${restaurant.city}</p>
        <p>Puhelinnumero ${restaurant.phone}</p>
        <p>${restaurant.company}</p>
        <h4>Päivän ruokalista:</h4>
        <ul>${coursesHTML}</ul>
        <button id="closeBtn">Sulje ikkuna</button>
      `;
        modal.showModal();

        document.getElementById('closeBtn').addEventListener('click', () => {
          modal.close();
          rivi.classList.remove('highlight');
        });

        modal.addEventListener('click', (e) => {
          if (e.target === modal) {
            modal.close();
            rivi.classList.remove('highlight');
          }
        });
      } else {
        modal.close();
      }
    });

    const nimiSolu = document.createElement('td');
    nimiSolu.innerText = restaurant.name;

    const osoiteSolu = document.createElement('td');
    osoiteSolu.innerText = `${restaurant.address} ${restaurant.city}`;

    rivi.append(nimiSolu, osoiteSolu);
    document.querySelector('#target').appendChild(rivi);
  }
}

makeRestaurantList();
