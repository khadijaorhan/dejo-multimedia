export type Artwork = {
  id: string; file: string; image: string; title: string; artist: string; year: string;
  medium: string; movement: string; location: string; description: string; story: string;
  notes: { label: 'Verified' | 'Interpretation' | 'Unverified' | 'Not documented'; text: string }[];
  sources: { label: string; url: string }[];
};

// Exact 75 supplied image files are copied to ASCII-only paths in /public/images/dejo-gallery.
// Only entries with linked museum records are marked Verified. Others need research.
export const artworks: Artwork[] = [
  {
    "id": "1",
    "file": "Alfred_Guillou_-_Adieu,_1892,_Musée_des_beaux-arts_de_Quimper.jpg",
    "image": "/images/dejo-gallery/artwork-001.jpg",
    "title": "The Farewell",
    "artist": "Alfred Guillou",
    "year": "1892",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "2",
    "file": "Blossoming_Almond_Tree.jpg",
    "image": "/images/dejo-gallery/artwork-002.jpg",
    "title": "Almond Blossom",
    "artist": "Vincent van Gogh",
    "year": "1890",
    "medium": "Oil on canvas",
    "movement": "Post-Impressionism",
    "location": "Van Gogh Museum, Amsterdam",
    "description": "Van Gogh painted flowering almond branches against a blue sky as a gift celebrating the birth of his nephew Vincent Willem.",
    "story": "Van Gogh painted flowering almond branches against a blue sky as a gift celebrating the birth of his nephew Vincent Willem. The work connects the arrival of spring with a new life.",
    "notes": [
      {
        "label": "Verified",
        "text": "Verified from the linked museum collection record."
      }
    ],
    "sources": [
      {
        "label": "Van Gogh Museum",
        "url": "https://www.vangoghmuseum.nl/en/art-and-stories/stories/stories-overview/brotherly-love"
      }
    ]
  },
  {
    "id": "3",
    "file": "Caspar_David_Friedrich_-_Wanderer_above_the_Sea_of_Fog.jpeg",
    "image": "/images/dejo-gallery/artwork-003.jpeg",
    "title": "Wanderer above the Sea of Fog",
    "artist": "Caspar David Friedrich",
    "year": "c. 1818",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "A solitary traveler stands above a sea of mist. The view is often interpreted as a Romantic meditation on nature, uncertainty, and human experience.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "4",
    "file": "Chatou_hires.jpg",
    "image": "/images/dejo-gallery/artwork-004.jpg",
    "title": "Chatou (exact work unconfirmed)",
    "artist": "Not verified",
    "year": "Not yet verified",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "5",
    "file": "checkmate.jpg",
    "image": "/images/dejo-gallery/artwork-005.jpg",
    "title": "Checkmate (exact work unconfirmed)",
    "artist": "Not verified",
    "year": "Not yet verified",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "6",
    "file": "Claude_Monet,_Le_Grand_Canal.jpg",
    "image": "/images/dejo-gallery/artwork-006.jpg",
    "title": "The Grand Canal, Venice",
    "artist": "Claude Monet",
    "year": "1908",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "7",
    "file": "Claude_Monet_-_Poppy_Field_-_Google_Art_Project.jpg",
    "image": "/images/dejo-gallery/artwork-007.jpg",
    "title": "Poppy Field",
    "artist": "Claude Monet",
    "year": "1873",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "8",
    "file": "Claude_Monet_-_Woman_with_a_Parasol_-_Madame_Monet_and_Her_Son_-_Google_Art_Project.jpg",
    "image": "/images/dejo-gallery/artwork-008.jpg",
    "title": "Woman with a Parasol – Madame Monet and Her Son",
    "artist": "Claude Monet",
    "year": "1875",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "9",
    "file": "daniel-in-the-lions-den.jpg",
    "image": "/images/dejo-gallery/artwork-009.jpg",
    "title": "Daniel in the Lions’ Den (attribution unconfirmed)",
    "artist": "Not verified",
    "year": "Not yet verified",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "10",
    "file": "David_-_The_Death_of_Socrates.jpg",
    "image": "/images/dejo-gallery/artwork-010.jpg",
    "title": "The Death of Socrates",
    "artist": "Jacques-Louis David",
    "year": "1787",
    "medium": "Oil on canvas",
    "movement": "Neoclassicism",
    "location": "The Metropolitan Museum of Art, New York",
    "description": "David depicts Socrates in prison in 399 BCE, preparing to drink hemlock after his conviction in Athens.",
    "story": "David depicts Socrates in prison in 399 BCE, preparing to drink hemlock after his conviction in Athens. The philosopher gestures upward while his disciples grieve; the scene draws on Plato’s account of Socrates’ last hours.",
    "notes": [
      {
        "label": "Verified",
        "text": "Verified from the linked museum collection record."
      }
    ],
    "sources": [
      {
        "label": "The Metropolitan Museum of Art",
        "url": "https://www.metmuseum.org/art/collection/search/436105"
      }
    ]
  },
  {
    "id": "11",
    "file": "death-and-the-maiden.jpe",
    "image": "/images/dejo-gallery/artwork-011.jpg",
    "title": "Death and the Maiden (attribution unconfirmed)",
    "artist": "Not verified",
    "year": "Not yet verified",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "12",
    "file": "Death_of_Marat_by_David.jpg",
    "image": "/images/dejo-gallery/artwork-012.jpg",
    "title": "The Death of Marat",
    "artist": "Jacques-Louis David",
    "year": "1793",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "13",
    "file": "De_aardappeleters_-_s0005V1962_-_Van_Gogh_Museum.jpg",
    "image": "/images/dejo-gallery/artwork-013.jpg",
    "title": "The Potato Eaters",
    "artist": "Vincent van Gogh",
    "year": "1885",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "14",
    "file": "Edvard_Munch_-_Vampire_(1895)_-_Google_Art_Project.jpg",
    "image": "/images/dejo-gallery/artwork-014.jpg",
    "title": "Vampire (Love and Pain)",
    "artist": "Edvard Munch",
    "year": "1895",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "15",
    "file": "flaming-june.jpg",
    "image": "/images/dejo-gallery/artwork-015.jpg",
    "title": "Flaming June",
    "artist": "Frederic Leighton",
    "year": "c. 1895",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "16",
    "file": "Gustave_Doré_Les_Saltimbanques.jpg",
    "image": "/images/dejo-gallery/artwork-016.jpg",
    "title": "The Acrobats (Les Saltimbanques)",
    "artist": "Gustave Doré",
    "year": "1874",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "17",
    "file": "Henri_BIVA,_ca_1905-06,_Matin_à_Villeneuve,_Salon_1906_postcard_-_original_painting,_oil_on_canvas,_151.1_x_125.1_cm,_private_collection.jpeg",
    "image": "/images/dejo-gallery/artwork-017.jpeg",
    "title": "Morning at Villeneuve (Matin à Villeneuve)",
    "artist": "Henri Biva",
    "year": "c. 1905–1906",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "18",
    "file": "ivan-the-terrible-and-his-son..jpg",
    "image": "/images/dejo-gallery/artwork-018.jpg",
    "title": "Ivan the Terrible and His Son Ivan",
    "artist": "Ilya Repin",
    "year": "1885",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The scene depicts Tsar Ivan IV holding his wounded son. It is commonly discussed as an image of violence, remorse, and tragic family conflict.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "19",
    "file": "Jan_Matejko_-_Upadek_Polski_(Reytan).jpg",
    "image": "/images/dejo-gallery/artwork-019.jpg",
    "title": "Rejtan, or the Fall of Poland",
    "artist": "Jan Matejko",
    "year": "1866",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "20",
    "file": "JEAN_LOUIS_THÉODORE_GÉRICAULT_-_La_Balsa_de_la_Medusa_(Museo_del_Louvre,_1818-19).jpg",
    "image": "/images/dejo-gallery/artwork-020.jpg",
    "title": "The Raft of the Medusa",
    "artist": "Théodore Géricault",
    "year": "1818–1819",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "Survivors of the wreck of the French frigate Méduse signal toward a distant ship. The subject became a powerful image of human desperation and political controversy.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "21",
    "file": "John_Henry_Fuseli_-_The_Nightmare.jpe",
    "image": "/images/dejo-gallery/artwork-021.jpg",
    "title": "The Nightmare",
    "artist": "Henry Fuseli",
    "year": "1781",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "A sleeping woman is visited by a sinister incubus and a horse-like apparition. The image evokes nightmares, anxiety, and the uncanny.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "22",
    "file": "John_Martin_-_Belshazzar's_Feast_-_Google_Art_Project.jpg",
    "image": "/images/dejo-gallery/artwork-022.jpg",
    "title": "Belshazzar’s Feast",
    "artist": "John Martin",
    "year": "1820",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "23",
    "file": "Judit_decapitando_a_Holofernes,_por_Artemisia_Gentileschi.jpg",
    "image": "/images/dejo-gallery/artwork-023.jpg",
    "title": "Judith Slaying Holofernes",
    "artist": "Artemisia Gentileschi",
    "year": "c. 1612–1613",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "Judith kills the Assyrian general Holofernes in a dramatic scene from the biblical Book of Judith. The painting emphasizes decisive physical action.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "24",
    "file": "Karl_Brullov_-_The_Last_Day_of_Pompeii_-_Google_Art_Project.jpg",
    "image": "/images/dejo-gallery/artwork-024.jpg",
    "title": "The Last Day of Pompeii",
    "artist": "Karl Bryullov",
    "year": "1830–1833",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The painting imagines the destruction of Pompeii during the eruption of Mount Vesuvius in AD 79, with families struggling to escape the catastrophe.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "25",
    "file": "Lady_with_an_Ermine_-_Leonardo_da_Vinci_(adjusted_levels).jpg",
    "image": "/images/dejo-gallery/artwork-025.jpg",
    "title": "Lady with an Ermine",
    "artist": "Leonardo da Vinci",
    "year": "c. 1489–1491",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "26",
    "file": "Las_Meninas,_by_Diego_Velázquez,_from_Prado_in_Google_Earth.jpg",
    "image": "/images/dejo-gallery/artwork-026.jpg",
    "title": "Las Meninas",
    "artist": "Diego Velázquez",
    "year": "1656",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "Velázquez shows the Spanish court in a complex interior with mirrors, glances, and the painter himself. Its shifting viewpoints invite questions about looking and representation.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "27",
    "file": "La_decapitación_de_San_Juan_Bautista,_por_Caravaggio.jpg",
    "image": "/images/dejo-gallery/artwork-027.jpg",
    "title": "The Beheading of Saint John the Baptist",
    "artist": "Caravaggio",
    "year": "1608",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "28",
    "file": "La_ronda_de_noche,_por_Rembrandt_van_Rijn.jpg",
    "image": "/images/dejo-gallery/artwork-028.jpg",
    "title": "The Night Watch",
    "artist": "Rembrandt van Rijn",
    "year": "1642",
    "medium": "Oil on canvas",
    "movement": "Dutch Golden Age / Baroque",
    "location": "Rijksmuseum, Amsterdam",
    "description": "Rembrandt completed this dynamic portrait of an Amsterdam civic guard company in 1642.",
    "story": "Rembrandt completed this dynamic portrait of an Amsterdam civic guard company in 1642. Rather than arranging the guardsmen in a static row, he depicted them preparing to march. The name “The Night Watch” was applied long after the painting was made.",
    "notes": [
      {
        "label": "Verified",
        "text": "Verified from the linked museum collection record."
      }
    ],
    "sources": [
      {
        "label": "Rijksmuseum",
        "url": "https://www.rijksmuseum.nl/en/collection/object/The-Night-Watch-Militia-Company-of-District-II-under-the-Command-of-Captain-Frans-Banninck-Cocq--3137deb45cd7765f9a76084a16c99544"
      }
    ]
  },
  {
    "id": "29",
    "file": "Martin,_John_-_The_Seventh_Plague_-_1823.jpg",
    "image": "/images/dejo-gallery/artwork-029.jpg",
    "title": "The Seventh Plague of Egypt",
    "artist": "John Martin",
    "year": "1823",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "30",
    "file": "mona-lisa.webp",
    "image": "/images/dejo-gallery/artwork-030.webp",
    "title": "Mona Lisa",
    "artist": "Leonardo da Vinci",
    "year": "c. 1503–1519",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "Leonardo portrays a seated woman against a distant landscape. The painting is renowned for its subtle modeling, atmospheric perspective, and enigmatic expression.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "31",
    "file": "N.C._Wyeth_-_The_Passing_of_Robin_Hood.jpg",
    "image": "/images/dejo-gallery/artwork-031.jpg",
    "title": "The Passing of Robin Hood",
    "artist": "N. C. Wyeth",
    "year": "Not yet verified",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "32",
    "file": "Old_guitarist_chicago.jpg",
    "image": "/images/dejo-gallery/artwork-032.jpg",
    "title": "The Old Guitarist",
    "artist": "Pablo Picasso",
    "year": "1903–1904",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "33",
    "file": "ophelia.jpg",
    "image": "/images/dejo-gallery/artwork-033.jpg",
    "title": "Ophelia",
    "artist": "John Everett Millais",
    "year": "1851–1852",
    "medium": "Oil on canvas",
    "movement": "Pre-Raphaelite",
    "location": "Tate Britain, London",
    "description": "Millais illustrates the death of Ophelia described in Shakespeare’s Hamlet.",
    "story": "Millais illustrates the death of Ophelia described in Shakespeare’s Hamlet. He studied the natural landscape in detail, while Elizabeth Siddal posed for the figure of Ophelia.",
    "notes": [
      {
        "label": "Verified",
        "text": "Verified from the linked museum collection record."
      }
    ],
    "sources": [
      {
        "label": "Tate",
        "url": "https://www.tate.org.uk/art/artworks/millais-ophelia-n01506"
      }
    ]
  },
  {
    "id": "34",
    "file": "Peter_Paul_Rubens_-_Night_Scene_-_WGA20423.jpg",
    "image": "/images/dejo-gallery/artwork-034.jpg",
    "title": "Night Scene (exact title unconfirmed)",
    "artist": "Peter Paul Rubens",
    "year": "Not yet verified",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "35",
    "file": "Pierre-Auguste_Renoir,_French_-_The_Grands_Boulevards_-_Google_Art_Project.jpg",
    "image": "/images/dejo-gallery/artwork-035.jpg",
    "title": "The Grands Boulevards",
    "artist": "Pierre-Auguste Renoir",
    "year": "1875",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "36",
    "file": "Pierre-Auguste_Renoir_(French_-_La_Promenade_-_Google_Art_Project.jpg",
    "image": "/images/dejo-gallery/artwork-036.jpg",
    "title": "La Promenade",
    "artist": "Pierre-Auguste Renoir",
    "year": "1870",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "37",
    "file": "Pierre-Auguste_Renoir_-_By_the_Water.jpg",
    "image": "/images/dejo-gallery/artwork-037.jpg",
    "title": "By the Water",
    "artist": "Pierre-Auguste Renoir",
    "year": "Not yet verified",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "38",
    "file": "Pierre-Auguste_Renoir_-_La_Grenouillère.jpg",
    "image": "/images/dejo-gallery/artwork-038.jpg",
    "title": "La Grenouillère",
    "artist": "Pierre-Auguste Renoir",
    "year": "1869",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "39",
    "file": "Pierre-Auguste_Renoir_-_Le_peintre_Jules_Le_Coeur_et_ses_chiens_dans_la_forêt_de_Fontainebleau_(1866).jpg",
    "image": "/images/dejo-gallery/artwork-039.jpg",
    "title": "Jules Le Cœur and His Dogs in the Forest of Fontainebleau",
    "artist": "Pierre-Auguste Renoir",
    "year": "1866",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "40",
    "file": "Pierre-Auguste_Renoir_-_Le_Pêcheur_à_la_ligne.jpg",
    "image": "/images/dejo-gallery/artwork-040.jpg",
    "title": "The Fisherman (Le Pêcheur à la ligne)",
    "artist": "Pierre-Auguste Renoir",
    "year": "Not yet verified",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "41",
    "file": "Pierre-Auguste_Renoir_-_Madame_Monet_and_her_Son.jpg",
    "image": "/images/dejo-gallery/artwork-041.jpg",
    "title": "Madame Monet and Her Son",
    "artist": "Pierre-Auguste Renoir",
    "year": "1874",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "42",
    "file": "Portrait_of_Dr._Gachet.jpg",
    "image": "/images/dejo-gallery/artwork-042.jpg",
    "title": "Portrait of Dr. Gachet",
    "artist": "Vincent van Gogh",
    "year": "1890",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "Van Gogh painted Dr. Paul Gachet, who cared for him during his stay in Auvers-sur-Oise in 1890. The doctor’s pose and expression are often interpreted as melancholic.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "43",
    "file": "Rembrandt_-_The_Abduction_of_Europa_-_Google_Art_Project.jpg",
    "image": "/images/dejo-gallery/artwork-043.jpg",
    "title": "The Abduction of Europa",
    "artist": "Rembrandt van Rijn",
    "year": "1632",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "44",
    "file": "Rembrandt_-_The_Philosopher_in_Meditation.jpg",
    "image": "/images/dejo-gallery/artwork-044.jpg",
    "title": "Philosopher in Meditation",
    "artist": "Rembrandt van Rijn",
    "year": "1632",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "45",
    "file": "Rembrandt_Christ_in_the_Storm_on_the_Lake_of_Galilee.jpg",
    "image": "/images/dejo-gallery/artwork-045.jpg",
    "title": "Christ in the Storm on the Sea of Galilee",
    "artist": "Rembrandt van Rijn",
    "year": "1633",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "46",
    "file": "Rembrandt_Harmensz_van_Rijn_-_Return_of_the_Prodigal_Son_-_Google_Art_Project.jpg",
    "image": "/images/dejo-gallery/artwork-046.jpg",
    "title": "The Return of the Prodigal Son",
    "artist": "Rembrandt van Rijn",
    "year": "c. 1668–1669",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "47",
    "file": "Rembrandt_The_Artist_in_his_studio.jpg",
    "image": "/images/dejo-gallery/artwork-047.jpg",
    "title": "The Artist in His Studio",
    "artist": "Rembrandt van Rijn",
    "year": "c. 1628",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "48",
    "file": "Rembrandt_Winterlandschap_1646.jpg",
    "image": "/images/dejo-gallery/artwork-048.jpg",
    "title": "Winter Landscape",
    "artist": "Rembrandt van Rijn",
    "year": "1646",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "49",
    "file": "Renoirgarden.jpg",
    "image": "/images/dejo-gallery/artwork-049.jpg",
    "title": "Garden Scene (exact work unconfirmed)",
    "artist": "Pierre-Auguste Renoir",
    "year": "Not yet verified",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "50",
    "file": "Saint_Jerome_Writing-Caravaggio_(1605-6).jpg",
    "image": "/images/dejo-gallery/artwork-050.jpg",
    "title": "Saint Jerome Writing",
    "artist": "Caravaggio",
    "year": "c. 1605–1606",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "51",
    "file": "Sebastian_Pether_-_River_Scene_-_Google_Art_Project.jpg",
    "image": "/images/dejo-gallery/artwork-051.jpg",
    "title": "River Scene",
    "artist": "Sebastian Pether",
    "year": "Not yet verified",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "52",
    "file": "self-portrait-with-death-playing-the-fiddle.jpg",
    "image": "/images/dejo-gallery/artwork-052.jpg",
    "title": "Self-Portrait with Death Playing the Fiddle",
    "artist": "Arnold Böcklin",
    "year": "1872",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "53",
    "file": "Spring Bouquet.jpg",
    "image": "/images/dejo-gallery/artwork-053.jpg",
    "title": "Spring Bouquet (attribution unconfirmed)",
    "artist": "Not verified",
    "year": "Not yet verified",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "54",
    "file": "Spring_Chatou_-_Renoir_-_1873.jpg",
    "image": "/images/dejo-gallery/artwork-054.jpg",
    "title": "Spring at Chatou",
    "artist": "Pierre-Auguste Renoir",
    "year": "1873",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "55",
    "file": "stanczyk.jpg",
    "image": "/images/dejo-gallery/artwork-055.jpg",
    "title": "Stańczyk",
    "artist": "Jan Matejko",
    "year": "1862",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "Matejko depicts the court jester Stańczyk in a moment of private sorrow while a celebration continues behind him. The contrast is often interpreted as a meditation on Poland’s fate.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "56",
    "file": "Starry_Night_Over_the_Rhone.jpg",
    "image": "/images/dejo-gallery/artwork-056.jpg",
    "title": "Starry Night Over the Rhône",
    "artist": "Vincent van Gogh",
    "year": "1888",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "57",
    "file": "sunflowers.jpg",
    "image": "/images/dejo-gallery/artwork-057.jpg",
    "title": "Sunflowers",
    "artist": "Vincent van Gogh",
    "year": "1888–1889",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "58",
    "file": "The Starry Night.jpg",
    "image": "/images/dejo-gallery/artwork-058.jpg",
    "title": "The Starry Night",
    "artist": "Vincent van Gogh",
    "year": "1889",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "Van Gogh painted an intensely animated night sky over a village, with a prominent cypress in the foreground. The image combines observation with imaginative composition.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "59",
    "file": "the-card-players.jpg",
    "image": "/images/dejo-gallery/artwork-059.jpg",
    "title": "The Card Players",
    "artist": "Paul Cézanne",
    "year": "c. 1890–1895",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "60",
    "file": "the-hireling-shepherd.jpg",
    "image": "/images/dejo-gallery/artwork-060.jpg",
    "title": "The Hireling Shepherd",
    "artist": "William Holman Hunt",
    "year": "1851",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "61",
    "file": "the-kiss.webp",
    "image": "/images/dejo-gallery/artwork-061.webp",
    "title": "The Kiss",
    "artist": "Gustav Klimt",
    "year": "1907–1908",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "Klimt depicts an embracing couple wrapped in decorative gold-patterned garments. The work is often interpreted as a celebration of intimacy and union.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "62",
    "file": "the-last-supper.jpg",
    "image": "/images/dejo-gallery/artwork-062.jpg",
    "title": "The Last Supper",
    "artist": "Leonardo da Vinci",
    "year": "c. 1495–1498",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "Leonardo depicts Christ’s announcement that one of his apostles will betray him. The disciples’ varied reactions organize the dramatic narrative.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "63",
    "file": "the-love-letter.png",
    "image": "/images/dejo-gallery/artwork-063.png",
    "title": "The Love Letter",
    "artist": "Johannes Vermeer",
    "year": "c. 1669–1670",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "64",
    "file": "the-persistence-of-memory.jpg",
    "image": "/images/dejo-gallery/artwork-064.jpg",
    "title": "The Persistence of Memory",
    "artist": "Salvador Dalí",
    "year": "1931",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "Dalí places soft, melting watches in a dreamlike landscape. The painting is closely associated with Surrealism and unstable perceptions of time.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "65",
    "file": "the-romans-in-their-decadence.jpg",
    "image": "/images/dejo-gallery/artwork-065.jpg",
    "title": "The Romans in Their Decadence",
    "artist": "Thomas Couture",
    "year": "1847",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "66",
    "file": "the-school-of-athens.jpg",
    "image": "/images/dejo-gallery/artwork-066.jpg",
    "title": "The School of Athens",
    "artist": "Raphael",
    "year": "1509–1511",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "Raphael imagines ancient philosophers gathered in a monumental classical setting. Plato and Aristotle occupy the center of the composition.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "67",
    "file": "the-scream.jpg",
    "image": "/images/dejo-gallery/artwork-067.jpg",
    "title": "The Scream",
    "artist": "Edvard Munch",
    "year": "1893",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "Munch portrays a figure holding its head beneath a turbulent sky. The image is widely associated with anxiety and existential distress.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "68",
    "file": "the-wedding-at-cana.jpg",
    "image": "/images/dejo-gallery/artwork-068.jpg",
    "title": "The Wedding at Cana",
    "artist": "Paolo Veronese",
    "year": "1563",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "Veronese depicts the biblical wedding feast at Cana, where Jesus turns water into wine, in an expansive Venetian banquet setting.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "69",
    "file": "the-weeping-woman.jpg",
    "image": "/images/dejo-gallery/artwork-069.jpg",
    "title": "The Weeping Woman",
    "artist": "Pablo Picasso",
    "year": "1937",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "Picasso’s image of a crying woman is frequently discussed in relation to the suffering represented in his 1937 work Guernica.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "70",
    "file": "The_Roses_of_Heliogabalus.jpg",
    "image": "/images/dejo-gallery/artwork-070.jpg",
    "title": "The Roses of Heliogabalus",
    "artist": "Lawrence Alma-Tadema",
    "year": "1888",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "71",
    "file": "Thomas_Jones_The_Bard_1774.jpg",
    "image": "/images/dejo-gallery/artwork-071.jpg",
    "title": "The Bard",
    "artist": "Thomas Jones",
    "year": "1774",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "72",
    "file": "V.V.Pukirev_-_The_Arranged_Marriage.jpg",
    "image": "/images/dejo-gallery/artwork-072.jpg",
    "title": "The Unequal Marriage",
    "artist": "Vasili Pukirev",
    "year": "1862",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "73",
    "file": "Vincent_van_Gogh_-_Wheatfield_with_crows_-_Google_Art_Project.jpg",
    "image": "/images/dejo-gallery/artwork-073.jpg",
    "title": "Wheatfield with Crows",
    "artist": "Vincent van Gogh",
    "year": "1890",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "74",
    "file": "William_Holman_Hunt_-_The_Birthday.jpg",
    "image": "/images/dejo-gallery/artwork-074.jpg",
    "title": "The Birthday (exact work unconfirmed)",
    "artist": "William Holman Hunt",
    "year": "Not yet verified",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  },
  {
    "id": "75",
    "file": "WLANL_-_artanonymous_-_De_hut.jpg",
    "image": "/images/dejo-gallery/artwork-075.jpg",
    "title": "The Hut (De hut; artist unconfirmed)",
    "artist": "Not verified",
    "year": "Not yet verified",
    "medium": "Not yet verified",
    "movement": "Not yet verified",
    "location": "Not yet verified",
    "description": "The artwork is included in the Dejo collection. Its full historical account has not yet been independently verified against a museum or scholarly catalogue.",
    "story": "Historical context and the artwork’s documented provenance are pending source verification.",
    "notes": [
      {
        "label": "Unverified",
        "text": "Identification based on the supplied filename; attribution, date and historical account still require independent verification."
      }
    ],
    "sources": []
  }
];
