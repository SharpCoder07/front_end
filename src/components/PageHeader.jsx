import { NavLink, useLocation } from 'react-router-dom';
import { hasModulePermission } from '../utils/UserAccess';

// Button type constants
const BUTTON_TYPES = {
  ANCHOR: 'anchor',
  LINK: 'link',
  BUTTON: 'button'
};

// Permission check helper
const requiresWritePermission = (label) =>
  ['Create', 'Import Data'].includes(label);

const requiresImportPermission = (label) =>
  label === 'Import Data';

const requiresSuperAdmin = (label) =>
  label === 'Export';

// Button configuration factory
const createButtonConfig = (button, user, module) => {
  if (!button.label) return null;

  const config = {
    label: button.label,
    to: button.to,
    href: button.href,
    download: button.download,
    className: button.className || '',
    attributes: button.attributes || {},
    type: button.href ? BUTTON_TYPES.ANCHOR : (button.to ? BUTTON_TYPES.LINK : BUTTON_TYPES.BUTTON)
  };

  // Determine visibility based on permissions
  if (requiresWritePermission(button.label)) {
    config.show = hasModulePermission(user, module, 'write');
  } else if (requiresImportPermission(button.label)) {
    config.show = hasModulePermission(user, module, 'import');
  } else if (requiresSuperAdmin(button.label)) {
    config.show = user?.is_super_admin;
  } else {
    config.show = true;
  }

  return config;
};

// Button renderer
const renderButton = (button, index) => {
  const key = `btn-${index}`;

  switch (button.type) {
    case BUTTON_TYPES.ANCHOR:
      return (
        <a
          key={key}
          href={button.href}
          download={button.download}
          className={button.className}
          {...button.attributes}
        >
          {button.label}
        </a>
      );

    case BUTTON_TYPES.LINK:
      return (
        <NavLink
          key={key}
          to={button.to}
          className={button.className}
          {...button.attributes}
        >
          {button.label}
        </NavLink>
      );

    case BUTTON_TYPES.BUTTON:
    default:
      return (
        <button
          key={key}
          type="button"
          className={button.className}
          {...button.attributes}
        >
          {button.label}
        </button>
      );
  }
};

export default function PageHeader({
  title,
  user,
  headerTabs = [],
  setActiveTab = () => {},
  activeTab = '',
  module,
  buttons = [], // New prop to replace all individual button props
  extraButtons,
  viewToggleButton,
  hideButtonsOnVerifiedData = true // Make this configurable
}) {
  const location = useLocation();
  const shouldShowButtons = !hideButtonsOnVerifiedData || location.pathname !== '/verified-data';

  // Process button configurations
  const buttonConfigs = buttons
    .map(button => createButtonConfig(button, user, module))
    .filter(config => config && config.show);

  return (
    <div className="header">
      <div className="header-body">
        <div className="row align-items-end justify-content-between">
          <div className="col d-flex align-items-center">
            <h2 className="header-title me-3 mb-0">{title}</h2>
            {viewToggleButton && <div>{viewToggleButton}</div>}
          </div>


          <div className="col-auto">
            {extraButtons}
            {shouldShowButtons && buttonConfigs.map(renderButton)}
          </div>
        </div>

        {/* Conditionally Render Header Tabs */}
        {headerTabs.length > 0 && (
          <div className="row align-items-center">
            <div className="col">
              <ul className="nav nav-tabs nav-overflow header-tabs">
                {headerTabs.map(({ tab, label, count }) => (
                  <li className="nav-item" key={label}>
                    <a
                      href="#"
                      className={`nav-link text-nowrap pb-3 mb-4 ${activeTab === tab ? 'active' : ''}`}
                      onClick={() => setActiveTab(tab)} // Set active tab on click
                    >
                      {label}
                      {count !== undefined && count !== null && (
                        <span className="badge rounded-pill text-bg-secondary-subtle">{count}</span>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Usage example:
/*
<PageHeader
  title="My Page"
  user={currentUser}
  module="users"
  buttons={[
    {
      label: "Create",
      to: "/create",
      className: "btn btn-primary"
    },
    {
      label: "Export",
      className: "btn btn-secondary",
      attributes: { onClick: handleExport }
    },
    {
      label: "Download PDF",
      href: "/download/file.pdf",
      download: true,
      className: "btn btn-outline-primary"
    }
  ]}
  extraButtons={<SomeCustomButton />}
  viewToggleButton={<ToggleComponent />}
/>
*/