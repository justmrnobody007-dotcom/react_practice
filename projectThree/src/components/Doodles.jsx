/* Hand-drawn storybook SVG illustrations matching the cream, dusty-blue & cherry-red stationery theme */

export function DrippyDoodle({ size = 110, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 125"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Drippy the water droplet"
    >
      {/* Soft shadow puddle underneath */}
      <ellipse cx="60" cy="113" rx="28" ry="6" fill="#7CA5BE" opacity="0.4" />

      {/* Plump hand-drawn droplet body */}
      <path
        d="M60 15C56 26 27 56 27 79C27 98.5 41.5 110 60 110C78.5 110 93 98.5 93 79C93 56 64 26 60 15Z"
        fill="#FFFDF6"
        stroke="#3B312B"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Soft dusty-blue belly tint */}
      <path
        d="M34 81C35.5 96 47 104.5 60 104.5C73 104.5 84.5 96 86 81C79 86.5 70 89 60 89C50 89 41 86.5 34 81Z"
        fill="#B6D3E4"
      />

      {/* Tiny chef/explorer cloud cap perched on top (nod to the storybook kitty!) */}
      <path
        d="M47 26C44 20 49 14 55 16C57 10 66 10 68 16C74 15 78 21 74 26C69 29 52 29 47 26Z"
        fill="#92B9D1"
        stroke="#3B312B"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Little shine highlight */}
      <path
        d="M42 57C39 63 37.5 68 38 73"
        stroke="#92B9D1"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Expressive dot eyes */}
      <circle cx="49" cy="70" r="3" fill="#3B312B" />
      <circle cx="71" cy="70" r="3" fill="#3B312B" />

      {/* Rosy cherry-blush cheeks */}
      <ellipse cx="41" cy="76" rx="4.5" ry="2.6" fill="#E3979A" opacity="0.7" />
      <ellipse cx="79" cy="76" rx="4.5" ry="2.6" fill="#E3979A" opacity="0.7" />

      {/* Tiny cat-like happy smile */}
      <path
        d="M55 75.5C56.5 78 59 78 60 76C61 78 63.5 78 65 75.5"
        stroke="#3B312B"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Little vintage cherry-red ribbon bow under chin */}
      <path
        d="M49 87C54 90 66 90 71 87C71 91.5 67 94 60 94C53 94 49 91.5 49 87Z"
        fill="#A52B31"
        stroke="#3B312B"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M57 93L53 100M63 93L67 100"
        stroke="#A52B31"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Tiny waving droplet arms */}
      <path
        d="M27 76C20 74 17 69 20 65"
        stroke="#3B312B"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M93 76C100 74 103 69 100 65"
        stroke="#3B312B"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function CloudDoodle({ size = 72, className = '' }) {
  return (
    <svg
      width={size}
      height={size * 0.65}
      viewBox="0 0 90 58"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M22 47H68C76.5 47 82 41.5 82 34C82 27.5 77 22.5 70.5 22C69 13 61 7 51.5 7C43 7 36 12 33.5 19.5C32 19 30 18.8 28 19C19.5 19.5 13 26.5 13 35C13 42 16.8 47 22 47Z"
        fill="#FFFDF6"
        stroke="#3B312B"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24 41C32 42 58 42 68 41"
        stroke="#C5DCEB"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function SunDoodle({ size = 56, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="32"
        cy="32"
        r="14"
        fill="#EBC66C"
        stroke="#3B312B"
        strokeWidth="2.6"
      />
      <path
        d="M32 7V13M32 51V57M7 32H13M51 32H57M14.5 14.5L18.8 18.8M45.2 45.2L49.5 49.5M49.5 14.5L45.2 18.8M18.8 45.2L14.5 49.5"
        stroke="#3B312B"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function SparkleDoodle({ size = 18, color = '#A52B31', className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 2.5C12.7 8 16 11.3 21.5 12C16 12.7 12.7 16 12 21.5C11.3 16 8 12.7 2.5 12C8 11.3 11.3 8 12 2.5Z"
        stroke={color}
        strokeWidth="2"
        strokeLinejoin="round"
        fill="#FFFDF6"
      />
    </svg>
  )
}

export function ThermometerDoodle({ size = 34, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 9C16 6.8 17.8 5 20 5C22.2 5 24 6.8 24 9V22.5C26.5 24 28 26.6 28 29.5C28 33.6 24.4 37 20 37C15.6 37 12 33.6 12 29.5C12 26.6 13.5 24 16 22.5V9Z"
        fill="#FFFDF6"
        stroke="#3B312B"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="29.5" r="4.5" fill="#A52B31" />
      <path
        d="M20 16V28"
        stroke="#A52B31"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M27 11H30M27 15H29M27 19H30"
        stroke="#3B312B"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function TinyDropDoodle({ size = 30, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M18 5C16.5 9.5 8 18 8 24C8 29.5 12.5 33 18 33C23.5 33 28 29.5 28 24C28 18 19.5 9.5 18 5Z"
        fill="#92B9D1"
        stroke="#3B312B"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M13.5 23C13.5 25.5 15 27.5 17 28"
        stroke="#FFFDF6"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  )
}
