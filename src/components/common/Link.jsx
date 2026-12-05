import { forwardRef } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { withTrailingSlash } from '../../utils/url';

/*
 * Drop-in replacement for react-router's <Link> that always points at the
 * trailing-slash URL the server actually serves (see utils/url.js), so
 * crawlers never follow a link that 301-redirects.
 */
const Link = forwardRef(({ to, ...props }, ref) => (
  <RouterLink ref={ref} to={typeof to === 'string' ? withTrailingSlash(to) : to} {...props} />
));

Link.displayName = 'Link';

export { Link };
export default Link;
