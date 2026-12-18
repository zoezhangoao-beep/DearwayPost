export interface FaqItem {
  question: string;
  answer: string;
}

export const HOMEPAGE_FAQS: FaqItem[] = [
  {
    question: 'Do I need an account to create a postcard?',
    answer:
      'No. DearwayPost is designed with Guest Mode in mind so you can upload a photo, customize your postcard, download a standard JPG, and create a shareable link without registering first. A free account is only needed later if you want to keep a permanent collection.',
  },
  {
    question: 'Can I create a postcard on my phone?',
    answer:
      'Yes. DearwayPost follows a Mobile First design approach so every step—from choosing or taking a photo to writing your message and previewing both sides—is built for comfortable phone screens as well as desktop browsers.',
  },
  {
    question: 'How does location detection work?',
    answer:
      'Location detection only runs when you explicitly grant browser location permission. It converts your coordinates into a city and country (or a verified landmark when reliably available) and never exposes your exact GPS coordinates or street address on the postcard.',
  },
  {
    question: 'Can I upload my own photos?',
    answer:
      'Yes. Postcard Studio is planned to let you either capture a new travel photo on your phone or upload an existing photo from your library, while keeping original photo locations honest without faking current-device locations for older photos.',
  },
  {
    question: 'Can I send a postcard to someone by email?',
    answer:
      'Yes. Rather than sending a bulky image attachment, DearwayPost sends a private postcard link by email or messaging apps so your recipient experiences opening a sealed digital envelope first.',
  },
  {
    question: 'Does the recipient need an account?',
    answer:
      'Never. Anyone who receives your postcard link can open the envelope, flip the postcard, and read your photo, location, date, and personal note without creating an account.',
  },
  {
    question: 'Can I download my postcard?',
    answer:
      'Yes. Standard-quality JPG downloads are planned as a free core feature so you can save or share your finished postcard anytime.',
  },
  {
    question: 'Can I save postcards for later?',
    answer:
      'Automatic draft saving in your browser and temporary guest recovery are part of the core product design, while permanent personal collections (My Memories) and scheduled Future Letters are planned as upcoming expansions.',
  },
  {
    question: 'Is creating a postcard free?',
    answer:
      'Yes. Creating, customizing with free papers, fonts, stamps, and Quick Surprise designs, downloading standard JPGs, and sharing postcards will all remain free without forced subscriptions or ads.',
  },
  {
    question: 'Can I customize the postcard design?',
    answer:
      'Yes. You will be able to choose paper textures, fonts, stamps, travel postmarks, photo borders, decorative details, and front-and-back layouts—or use Surprise Me with element locking to explore matching combinations.',
  },
];
