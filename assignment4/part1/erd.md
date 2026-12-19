# Part 1: ERD for Musicana Records

![Musicana Records ERD](erd.svg)

## Entities

| Entity | Attributes | Key |
|--------|------------|-----|
| **Musician** | ID, Name, Address (Street, City), Phone | ID |
| **Instrument** | Name, MusicalKey | Name |
| **Album** | AlbumID, Title, CopyrightDate | AlbumID (Title is unique too) |
| **Song** | Title, Author | Title |

`Address` is a **composite attribute** made of `Street` and `City`.

## Relationships

| Relationship | Between | Cardinality | Participation | From the requirements |
|--------------|---------|:-----------:|---------------|-----------------------|
| **Plays** | Musician – Instrument | M : N | Partial on both sides | A musician may play several instruments, and an instrument may be played by several musicians. |
| **Performs** | Musician – Song | M : N | **Song total** (every song has at least one musician), Musician partial | A song is performed by one or more musicians, and a musician may perform several songs. |
| **Contains** | Album – Song | 1 : N | **Album total** (an album has songs), Song partial | An album has a number of songs, but no song may appear on more than one album. |
| **Produces** | Musician – Album | 1 : N | **Album total** (exactly one producer), Musician partial | Each album has exactly one producer, and a producer may produce several albums. |

Double lines in the diagram show total participation; single lines show partial participation.

## Same model in crow's-foot notation

GitHub renders this block as a diagram.

```mermaid
erDiagram
    MUSICIAN {
        int ID PK
        string Name
        string Street
        string City
        string Phone
    }
    INSTRUMENT {
        string Name PK
        string MusicalKey
    }
    ALBUM {
        int AlbumID PK
        string Title UK
        date CopyrightDate
    }
    SONG {
        string Title PK
        string Author
    }

    MUSICIAN }o--o{ INSTRUMENT : plays
    MUSICIAN }|--o{ SONG : performs
    ALBUM |o--|{ SONG : contains
    MUSICIAN ||--o{ ALBUM : produces
```
