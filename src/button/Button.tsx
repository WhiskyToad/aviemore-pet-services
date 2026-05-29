import className from 'classnames';

type IButtonProps = {
  xl?: boolean;
  children: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
};

const Button = (props: IButtonProps) => {
  const btnClass = className({
    btn: true,
    'btn-xl': props.xl,
    'btn-base': !props.xl,
    'btn-primary': true,
  });

  return (
    <button
      className={btnClass}
      onClick={props.onClick}
      type={props.type || 'button'}
    >
      {props.children}

      <style jsx>
        {`
          .btn {
            @apply inline-block rounded-md text-center focus:outline-none focus:ring-4 focus:ring-primary-200;
            transition:
              transform 220ms ease,
              box-shadow 220ms ease,
              background-color 220ms ease;
          }

          .btn:hover {
            transform: translateY(-3px);
          }

          .btn-base {
            @apply text-lg font-semibold py-2 px-4;
          }

          .btn-xl {
            @apply font-bold text-lg py-4 px-6 md:text-xl;
          }

          .btn-primary {
            @apply text-white bg-primary-700 shadow-lg shadow-primary-900/20;
          }

          .btn-primary:hover {
            @apply bg-primary-800;
          }
        `}
      </style>
    </button>
  );
};

export { Button };
