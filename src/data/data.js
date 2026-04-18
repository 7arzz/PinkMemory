import foto from "../assets/foto.jpg";
import foto1 from "../assets/foto1.jpg";
import foto2 from "../assets/foto2.jpg";
import foto3 from "../assets/foto3.jpg";
import foto4 from "../assets/foto4.jpg";

const data = {
  home: {
    title: "PinkMemory",
    subtitle: "A collection of beautiful moments together",
    button: "Enter My World",
  },

  about: {
    name: "[ Name ] 💗",
    desc: "The most beautiful person I know, inside and out.",
    facts: [
      "Loves everything blue and cute",
      "Has the most infectious, lovely laugh",
      "The kindest and most patient heart",
    ],
    photobooth: [foto, foto3, foto4],
  },

  book: [
    { type: "cover", title: "My Bini Gue (MBG) 💌" },
    {
      type: "text",
      content: "To the person who makes every day feel like a dream...",
    },
    {
      type: "text",
      content:
        "I wanted to create something small to remind you how much you mean to me.",
    },
    {
      type: "image",
      image: foto,
      caption: "Our Sweetest Memory 💗",
    },

    {
      type: "image",
      image: foto1,
      caption: "Your smile is my favorite thing 💗",
    },

    {
      type: "image",
      image: foto2,
      caption: "I love you more than words can say 💗",
    },

    { type: "closing", content: "Forever yours, always 💗" },
    { type: "back-cover", title: "The End 🌸" },
  ],
};

export default data;
