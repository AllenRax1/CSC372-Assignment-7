
//Event Listeners for the load categories button
document.getElementById('load-categories').addEventListener('click', async function () {
  const res = await fetch('/jokebook/categories');
  const data = await res.json();

  const list = document.getElementById('category-list');
  while (list.firstChild) {
    list.removeChild(list.firstChild);
  }

  for (let i = 0; i < data.length; i++) {
    const li = document.createElement('li');
    li.textContent = data[i].name;
    list.appendChild(li);
  }
});

//Event Listener for the load jokes buttonq
document.getElementById('load-jokes').addEventListener('click', async function () {
  const category = document.getElementById('category-input').value;
  const res = await fetch('/jokebook/category/' + category);
  const data = await res.json();

  const list = document.getElementById('joke-list');
  while (list.firstChild) {
    list.removeChild(list.firstChild);
  }

  for (let i = 0; i < data.length; i++) {
    const li = document.createElement('li');
    li.textContent = data[i].setup + ' — ' + data[i].delivery;
    list.appendChild(li);
  }
});

//Event listener fo the random joke button
document.getElementById('load-random').addEventListener('click', async function () {
  const res = await fetch('/jokebook/random');
  const joke = await res.json();

  const output = document.getElementById('random-joke');
  output.textContent = joke.setup + ' — ' + joke.delivery;
});


//Event Listener for the Add Joke Button
document.getElementById('add-joke').addEventListener('click', async function () {
  const category = document.getElementById('new-category').value;
  const setup = document.getElementById('new-setup').value;
  const delivery = document.getElementById('new-delivery').value;

  const res = await fetch('/jokebook/joke/add', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ category: category, setup: setup, delivery: delivery })
  });

  const result = await res.json();
  const output = document.getElementById('add-result');
  if (result.error) {
    output.textContent = 'Error: ' + result.error;
  } else {
    output.textContent = 'Joke added!';
  }
});
