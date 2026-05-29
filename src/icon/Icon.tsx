type IconName =
  | 'camera'
  | 'check'
  | 'heart'
  | 'home'
  | 'mail'
  | 'phone'
  | 'shield'
  | 'star';

type IIconProps = {
  name: IconName;
  className?: string;
};

const iconPaths: Record<IconName, string> = {
  camera:
    'M4 8h3l1.5-2h7L17 8h3v10H4V8Zm8 8a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z',
  check: 'm5 12 4 4L19 6',
  heart:
    'M20.5 8.5c0 5.5-8.5 10-8.5 10s-8.5-4.5-8.5-10A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 8.5 2.5Z',
  home: 'M4 11 12 4l8 7v8H5v-8Zm5 8v-5h6v5',
  mail: 'M4 6h16v12H4V6Zm0 1 8 6 8-6',
  phone:
    'M6.5 4h3l1.5 4-2 1.5a10 10 0 0 0 5.5 5.5l1.5-2 4 1.5v3a2 2 0 0 1-2 2A14 14 0 0 1 4.5 6a2 2 0 0 1 2-2Z',
  shield: 'M12 3 20 6v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3Z',
  star: 'm12 3 2.7 5.5 6.1.9-4.4 4.3 1 6-5.4-2.8L6.6 20l1-6-4.4-4.3 6.1-.9L12 3Z',
};

const Icon = (props: IIconProps) => (
  <svg
    aria-hidden="true"
    className={props.className || 'size-5'}
    fill="none"
    viewBox="0 0 24 24"
  >
    <path
      d={iconPaths[props.name]}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
    />
  </svg>
);

export { Icon };
export type { IconName };
