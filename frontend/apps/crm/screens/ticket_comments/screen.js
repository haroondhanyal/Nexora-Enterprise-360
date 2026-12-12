// UI screen definition for Ticket comments.
export const screen = {
  "id": "ticket_comments",
  "label": "Ticket comments",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Ticket comments",
    "description": "Record support replies and internal notes on a ticket.",
    "add": "Add ticket comment",
    "fields": [
      [
        "ticketId",
        "Support ticket",
        "relation",
        "tickets"
      ],
      [
        "comment",
        "Comment"
      ],
      [
        "visibility",
        "Visibility",
        "select",
        "Internal|Team only|Customer update|Public reply|Private note"
      ]
    ]
  },
  "columns": [
    [
      "ticketId",
      "Ticket"
    ],
    [
      "comment",
      "Comment"
    ],
    [
      "author",
      "Author"
    ],
    [
      "visibility",
      "Visibility"
    ],
    [
      "createdAt",
      "Added"
    ]
  ]
};
