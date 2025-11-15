module.exports = {
  sessions: [
    {id: 's1', title: 'First Chat'},
    {id: 's2', title: 'Project Discussion'},
  ],

  conversations: {
    s1: [
      {sender: 'user', text: 'Hello!'},
      {sender: 'bot', text: 'Hi! How can I help you today?'},
    ],
    s2: [
      {sender: 'user', text: 'Show me a sample table.'},
      {
        sender: 'bot',
        text: 'Here is a table:',
        table: [
          {name: 'Alice', age: 24},
          {name: 'Bob', age: 30},
        ],
      },
    ],
  },
}
