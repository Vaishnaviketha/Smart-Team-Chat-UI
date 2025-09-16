export const chats = [
  { id: 1, name: "Alice", lastMessage: "See you tomorrow!", time: "10:30 AM" },
  { id: 2, name: "Bob", lastMessage: "Thanks for the update!", time: "9:15 AM" },
  { id: 3, name: "Charlie", lastMessage: "Let’s meet at 5", time: "Yesterday" }
];

export const messages = {
  1: [
    { sender: "Alice", text: "Hey! Are we still on for tomorrow?" },
    { sender: "You", text: "Yes! Looking forward to it." }
  ],
  2: [
    { sender: "Bob", text: "Did you check the report?" },
    { sender: "You", text: "Yes, I’ll send feedback soon." }
  ],
  3: [
    { sender: "Charlie", text: "Let’s meet at 5 near the cafe." },
    { sender: "You", text: "Perfect, see you then!" }
  ]
};
