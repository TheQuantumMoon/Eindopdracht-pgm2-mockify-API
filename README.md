# Mockify API 🎶

## Introduction

Mockify is een RESTful API gebouwd met Node.js en Express. De applicatie fungeert als een mock back-end voor het beheren van muzieknummers (tracks) en afspeellijsten (playlists). De data wordt opgeslagen in en gelezen uit een lokaal JSON-bestand, waarbij gebruik is gemaakt van bestandssysteem-interacties (fs). JsDoc-documentatie is aanwezig.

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

- Input Filtering: Mogelijkheid om met query parameters te filteren op de naam van een attribuut (mag deel van de zoekterm zijn en is niet-hoofdlettergevoelig)

- Sorting: Mogelijkheid om lijsten oplopend (asc) of aflopend (desc) te sorteren via query parameters.

- Error Handling: Gebruik van correcte HTTP status codes (200, 201, 400, 404).

### Endpoints

| Methode | Endpoint      | Beschrijving                     | Query Params  |
| :------ | :------------ | :------------------------------- | :------------ |
| GET     | `/tracks`     | Haal alle nummers op             | sort=asc/desc |
| GET     | `/tracks/:id` | Haal één nummer op basis van ID  | /             |
| POST    | `/tracks`     | Voeg een nieuw nummer toe        | /             |
| PUT     | `/tracks/:id` | Vervang een volledig nummer      | /             |
| PATCH   | `/tracks/:id` | Bewerk een specifieke eigenschap | /             |
| DELETE  | `/tracks/:id` | Verwijder een nummer             | /             |

| Methode | Endpoint         | Beschrijving                          | Query Params  |
| :------ | :--------------- | :------------------------------------ | :------------ |
| GET     | `/playlists`     | Haal alle afspeellijsten op           | sort=asc/desc |
| GET     | `/playlists/:id` | Haal één afspeellijst op basis van ID | /             |
| POST    | `/playlists`     | Voeg een nieuwe afspeellijst toe      | /             |
| PUT     | `/playlists/:id` | Vervang een volledige afspeellijst    | /             |
| PATCH   | `/playlists/:id` | Bewerk een specifieke eigenschap      | /             |
| DELETE  | `/playlists/:id` | Verwijder een afspeellijst            | /             |

### Filtering

Buiten de eerde vermelde sorteerfunctionaliteit, is er ook ingebouwde filtering aan de hand van query parameters. Hierbij geef je de naam van het attribuut waarop je wilt filteren, bv "name" en de waarde. Je kan zo veel verschillende parameters stacken. Foute attribuut namen en de parameter "id" wordt genegeerd

## Author

Arnout Hennion, Student Graduaat Programmeren, Arteveldehogeschool Gent

_Deze beschrijving is gemaakt met ondersteunig van_ [Gemini](https://gemini.google.com/)
