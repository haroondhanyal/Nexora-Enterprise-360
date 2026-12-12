// UI screen definition for Marketing campaigns. Rendered by shared table/form components.
export const screen = {
  "id": "campaigns",
  "label": "Marketing campaigns",
  "kind": "record",
  "renderer": "campaignsScreen",
  "definition": {
    "title": "Marketing campaigns",
    "description": "Plan campaigns and record local performance. Email/SMS delivery is not connected.",
    "add": "Create campaign",
    "fields": [
      [
        "name",
        "Campaign name"
      ],
      [
        "channel",
        "Channel",
        "select",
        "Email|SMS|In-app"
      ],
      [
        "segmentId",
        "Customer segment",
        "relation",
        "segments"
      ],
      [
        "subject",
        "Subject / title"
      ],
      [
        "scheduledAt",
        "Scheduled date",
        "date"
      ],
      [
        "sentCount",
        "Recipients",
        "number"
      ],
      [
        "openCount",
        "Opens",
        "number"
      ],
      [
        "clickCount",
        "Clicks",
        "number"
      ],
      [
        "status",
        "Status",
        "select",
        "Draft|Planned|Completed|Cancelled"
      ]
    ]
  },
  "columns": [
    [
      "name",
      "Campaign"
    ],
    [
      "channel",
      "Channel"
    ],
    [
      "segmentId",
      "Segment"
    ],
    [
      "scheduledAt",
      "Scheduled"
    ],
    [
      "sentCount",
      "Recipients"
    ],
    [
      "openCount",
      "Opens"
    ],
    [
      "clickCount",
      "Clicks"
    ],
    [
      "status",
      "Status"
    ]
  ]
};
