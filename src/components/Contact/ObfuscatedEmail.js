import React from 'react';
import PropTypes from 'prop-types';

// The address is never written out in the source, the bundle, or the DOM:
// each piece is stored reversed and "@" and "." are drawn as SVG icons, so
// regex harvesters and text-based scrapers never see a complete address.
const USER = '81gnafs';
const HOST = ['rys', 'ude'];

const decode = (s) => s.split('').reverse().join('');

// mailto link disabled for now; the address is shown as plain text only.
// export const openMail = () => {
//   window.location.href = `mailto:${decode(USER)}${String.fromCharCode(64)}${HOST.map(decode).join('.')}`;
// };

// "at" glyph adapted from Feather Icons (MIT).
const AtIcon = () => (
  <svg className="obf-email-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <circle cx="12" cy="12" r="4" />
    <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94" />
  </svg>
);

const DotIcon = () => (
  <svg className="obf-email-dot" viewBox="0 0 8 24" aria-hidden="true" focusable="false">
    <circle cx="4" cy="19" r="2" />
  </svg>
);

const ObfuscatedEmail = ({ className }) => (
  <span className={`obf-email ${className}`.trim()}>
    <span>{decode(USER)}</span>
    <AtIcon />
    {HOST.map((part, i) => (
      <React.Fragment key={part}>
        {i > 0 && <DotIcon />}
        <span>{decode(part)}</span>
      </React.Fragment>
    ))}
  </span>
);

ObfuscatedEmail.defaultProps = {
  className: '',
};

ObfuscatedEmail.propTypes = {
  className: PropTypes.string,
};

export default ObfuscatedEmail;
