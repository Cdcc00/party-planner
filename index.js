// === Constants ===
const BASE = "https://fsa-crud-2aa9294fe819.herokuapp.com/api";
const COHORT = "/2607";
const RESOURCE = "/events";
const API = BASE + COHORT + RESOURCE;

// === State ===
let parties = [];
let selectedParty;

async function getParties() {
  try {
    const response = await fetch(API);
    const result = await response.json();

    parties = result.data;
    //console.log(parties);

    render();
  } catch (error) {
    console.log(error);
  }
}

//id name description date location

async function getParty(id) {
  try {
    const response = await fetch(API + "/" + id);
    const result = await response.json();

    selectedParty = result.data;
    console.log(selectedParty);

    render();
  } catch (error) {
    console.log(error);
  }
}

// === Components ===
function PartyListItem(party) {
  const { id, name, description, date, location } = party;
  const $li = document.createElement("li");

  $li.innerHTML = `<a href ="#selected"> ${name} </a>`;

  $li.addEventListener("click", () => getParty(id));

  return $li;
}

function PartyList() {
  const $ul = document.createElement("ul");
  $ul.classList.add("list");

  const $parties = parties.map(PartyListItem);
  $ul.replaceChildren(...$parties);

  return $ul;
}

function PartyDetails() {
  const $section = document.createElement("section");
  $section.classList.add("party");

  if (!selectedParty) {
    $section.innerHTML = `<p>Please select a party to learn more.</p>`;
  } else {
    $section.innerHTML = `
    <h3>${selectedParty.name} #${selectedParty.id}</h3>
    <p>${selectedParty.date}</p>
    <p>${selectedParty.location}</p>
    <p>${selectedParty.description}</p>
    `;
  }

  return $section;
}

// === Render ===
function render() {
  const $app = document.querySelector("#app");
  $app.innerHTML = `
    <h1>Party Planner</h1>
    <main>
      <section>
        <h2>Upcoming Parties</h2>
        <PartyList></PartyList>
      </section>

      <section id="selected">
        <h2>Party Detail</h2>
        <PartyDetails></PartyDetails>
      </section>
    </main>
  `;
  $app.querySelector("PartyList").replaceWith(PartyList());
  $app.querySelector("PartyDetails").replaceWith(PartyDetails());
}

async function init() {
  await getParties();
  render();
}

init();
