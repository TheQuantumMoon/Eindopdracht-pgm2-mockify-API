# Mockify API 🎶

## Introduction

Mockify is een RESTful API gebouwd met Node.js en Express. De applicatie fungeert als een mock back-end voor het beheren van muzieknummers (tracks) en afspeellijsten (playlists). De data wordt opgeslagen in en gelezen uit een lokaal JSON-bestand, waarbij gebruik is gemaakt van bestandssysteem-interacties (fs).

Dit project is ontwikkeld als eindopdracht voor het vak PGM 2.

## Installation

### Clone de repository in je projectmap

- `git clone https://github.com/pgm-2526-programming-2/eindopdracht-TheQuantumMoon.git`

### Open de terminal in je projectmap

- `cd *projectmap*`

### Installeer de dependencies

- `npm install`

### Start de server

- `npm index.js`

## Feature Overview

De API biedt volledige CRUD-functionaliteit aan voor twee models: tracks en playlists.

- Data Persistentie: Gegevens worden bewaard in een .json bestand.

- Validatie: Inputvalidatie is geïmplementeerd met Joi om te garanderen dat data correct wordt opgeslagen.

- Input Filtering:

- Sorting: Mogelijkheid om lijsten oplopend (asc) of aflopend (desc) te sorteren via query parameters.

- Error Handling: Gebruik van correcte HTTP status codes (200, 201, 400, 404).

### Endpoints

| Methode | Endpoint          | Beschrijving                     | Query Params  |
| :------ | :---------------- | :------------------------------- | :------------ |
| GET     | `/api/tracks`     | Haal alle nummers op             | sort=asc/desc |
| GET     | `/api/tracks/:id` | Haal één nummer op basis van ID  | /             |
| POST    | `/api/tracks`     | Voeg een nieuw nummer toe        | /             |
| PUT     | `/api/tracks/:id` | Vervang een volledig nummer      | /             |
| PATCH   | `/api/tracks/:id` | Bewerk een specifieke eigenschap | /             |
| DELETE  | `/api/tracks/:id` | Verwijder een nummer             | /             |

| Methode | Endpoint             | Beschrijving                          | Query Params  |
| :------ | :------------------- | :------------------------------------ | :------------ |
| GET     | `/api/playlists`     | Haal alle afspeellijsten op           | sort=asc/desc |
| GET     | `/api/playlists/:id` | Haal één afspeellijst op basis van ID | /             |
| POST    | `/api/playlists`     | Voeg een nieuwe afspeellijst toe      | /             |
| PUT     | `/api/playlists/:id` | Vervang een volledige afspeellijst    | /             |
| PATCH   | `/api/playlists/:id` | Bewerk een specifieke eigenschap      | /             |
| DELETE  | `/api/playlists/:id` | Verwijder een afspeellijst            | /             |

### Filtering

Buiten de eerde vermelde sorteerfunctionaliteit, is er ook ingebouwde filtering aan de hand van query parameters. Hierbij geeft je de naam van het attribuut waarop je wilt filteren, bv "name" en de waarde. Je kan zo veel verschillende parameters stacken. Foute attribuut namen en de parameters "id" en "spotifyUrl" worden genegeerd

## Author

Arnout Hennion, Student Graduaat Programmeren, Arteveldehogeschool Gent

_Deze beschrijving is gemaakt met behulp van_ [Gemini](https://gemini.google.com/)
