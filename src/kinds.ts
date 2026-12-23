// The three kinds of package, in one place for the cards, the filters and the plugin page.

export const KINDS = ['plugin', 'provider', 'step'] as const;
export type Kind = (typeof KINDS)[number];

export const KIND_INFO: Record<Kind, { label: string; short: string; use: string; icon: string }> = {
  plugin: {
    label: 'Plugin',
    short: 'Goes in createApp({ plugins }). It can listen to the lifecycle bus.',
    use: 'Call its factory and pass the result to <code>createApp({ plugins: [...] })</code>.',
    // A plug: two prongs and a cord.
    icon: 'M9 2v5M15 2v5M6 7h12v4a6 6 0 0 1-12 0zM12 17v5',
  },
  provider: {
    label: 'Provider',
    short: 'A base class: extend it and add your own @Provider. Built once at boot.',
    use: 'Extend the class it exports and put your own <code>@Provider({ provides })</code> on the subclass, in one of your modules. Override any method you need to.',
    // A box: built once, kept for the life of the app.
    icon: 'M3 7.5 12 3l9 4.5v9L12 21l-9-4.5zM3 7.5l9 4.5 9-4.5M12 12v9',
  },
  step: {
    label: 'Step',
    short: 'A base class: extend it and add your own @Step. Runs per request.',
    use: 'Extend the class it exports and put your own <code>@Step({ provides, needs })</code> on the subclass, in one of your modules. Override any method you need to.',
    // An arrow into a bar: one stop on the way through a request.
    icon: 'M3 12h12M11 6l6 6-6 6M21 4v16',
  },
};
