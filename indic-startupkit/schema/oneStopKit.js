// schemas/oneStopKit.js
export default {
    name: 'oneStopKit',
    title: 'One Stop Kit',
    type: 'document',
    fields: [
      {
        name: 'mainHeading',
        title: 'Main Heading',
        type: 'string',
      },
      {
        name: 'mvpText',
        title: 'MVP Text',
        type: 'string',
      },
      {
        name: 'payLaterText',
        title: 'Pay Later Text',
        type: 'string',
      },
      {
        name: 'pitchToProductText',
        title: 'Pitch To Product Text',
        type: 'string',
      },
      {
        name: 'icons',
        title: 'Icons',
        type: 'object',
        fields: [
          {
            name: 'rocket',
            title: 'Rocket Icon',
            type: 'image',
            options: { hotspot: true },
          },
          {
            name: 'mvp',
            title: 'MVP Icon',
            type: 'image',
            options: { hotspot: true },
          },
          {
            name: 'payLater',
            title: 'Pay Later Icon',
            type: 'image',
            options: { hotspot: true },
          },
          {
            name: 'pitchToProduct',
            title: 'Pitch To Product Icon',
            type: 'image',
            options: { hotspot: true },
          },
          {
            name: 'arrowLeft',
            title: 'Arrow Left Icon',
            type: 'image',
            options: { hotspot: true },
          },
          {
            name: 'arrowRight',
            title: 'Arrow Right Icon',
            type: 'image',
            options: { hotspot: true },
          },
          {
            name: 'arrowDown',
            title: 'Arrow Down Icon',
            type: 'image',
            options: { hotspot: true },
          },
        ],
      },
    ],
  };
  