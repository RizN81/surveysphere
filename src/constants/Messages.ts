import { GenericConstants } from './Constants';

export const Messages = {
  WELCOME: 'Welcome to Surevey Sphere',
  TAGLINE:
    'A dynamic, intuitive platform for discovering, completing, and sharing public surveys.',
};

//Attribution Page
export const AttributionText = {
  pageTitle: 'Content Attribution',
  intro:
    'This application uses publicly available content, AI-generated material, and open educational resources to generate survey content. We acknowledge and respect the original sources of the materials used.',

  sources: {
    title: 'Open Source Survey Platforms',
    description:
      'Some survey structures and question formats are adapted from public repositories and open-access websites such as:',
    links: {
      surveyMonkey: {
        name: 'SurveyMonkey',
        url: GenericConstants.SurveyMonkey,
      },
      googleForms: {
        name: 'Google Forms',
        url: GenericConstants.GoogleForm,
      },
    },
  },

  aiContent: {
    title: 'AI-Generated Content',
    description:
      "Some questions and topic suggestions have been generated using OpenAI's GPT-4 model. These are reviewed for quality before publishing in the app.",
  },

  userContent: {
    title: 'User-Contributed Content',
    description:
      'Users may submit content to shared surveys. If you believe any material has been used improperly or without permission, please contact us.',
    contactEmail: `mailto:${GenericConstants.EmailAddress}`,
  },

  lastUpdated: 'Last updated: July 7, 2025',
};
