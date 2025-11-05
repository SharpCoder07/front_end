export const navigation = [
  {
    "label": "Dashboard",
    "name": "dashboard",
    "link": "/dashboard",
    "icon": "MdDashboard",
    "subItems": [
      {
        "label": "Main Dashboard",
        "link": "/dashboard",
        "name": "dashboard",
        "icon": "RxDashboard"
      },
      {
        "label": "User Dashboard",
        "link": "/user-dashboard",
        "name": "user-dashboard",
        "icon": "RxDashboard",
        "isDefault": true
      },
    ],
    "isDefault": true
  },
  {
    "label": "Profiling",
    "link": "/profiling",
    "name": "profiling",
    "icon": "AiOutlineProfile",
    "subItems": [
      {
        "label": "Raw Data",
        "link": "/profiling",
        "name": "profiling",
        "icon": "MdOutlinePendingActions"
      },
      {
        "label": "Verified",
        "link": "/verified-data",
        "name": "profiling",
        "icon": "MdOutlineVerifiedUser"
      },
    ],
    "isDefault": false
  },
  {
    "label": "Leads",
    "link": "/leads",
    "name": "lead",
    "icon": "MdOutlineLeaderboard",
    "isDefault": false,
  },
  {
    "label": "Customers",
    "name": "customer",
    "icon": "TbUsersGroup",
    "subItems": [
      {
        "label": "List",
        "link": "/customer",
        "name": "customer",
        "icon": "PiNotebookLight"
      },
      {
        "label": "Categories",
        "link": "/custom-categories",
        "name": "custom-categories",
        "icon": "TbCategoryPlus"
      },
    ],
    "isDefault": false,
  },
  {
    "label": "Sales",
    "link": "/sales",
    "name": "sale",
    "icon": "LiaSellsy",
    "subItems": [
      {
        "label": "Proposals",
        "link": "/proposals",
        "name": "proposal",
        "icon": "PiNotebookLight"
      },
      {
        "label": "Invoices",
        "link": "/invoices",
        "name": "invoice",
        "icon": "PiNotebookLight"
      },
      {
        "label": "Credit Notes",
        "link": "/credit-notes",
        "name": "sale-credit-note",
        "icon": "PiNotebookLight"
      },
      {
        "label": "Payments",
        "link": "/payments",
        "name": "sale-payment",
        "icon": "PiNotebookLight"
      },
    ],
    "isDefault": false
  },
  {
    "label": "Purchase",
    "link": "/purchase",
    "name": "purchase",
    "icon": "CiBadgeDollar",
    "subItems": [
      {
        "label": "Vendors",
        "link": "/purchase/vendor",
        "name": "vendor",
        "icon": "MdCardMembership"
      },
      {
        "label": "Orders",
        "link": "/purchase-orders",
        "name": "purchase-order",
        "icon": "MdCardMembership"
      },
      {
        "label": "Invoices",
        "link": "/purchase-invoices",
        "name": "purchase-invoice",
        "icon": "MdCardMembership"
      },
      {
        "label": "Credit Notes",
        "link": "/purchase-credit-notes",
        "name": "purchase-credit-note",
        "icon": "MdCardMembership"
      },
      {
        "label": "Payments",
        "link": "/purchase-payments",
        "name": "purchase-payment",
        "icon": "MdCardMembership"
      },
    ],
    "isDefault": false
  },

  {
    "label": "Users",
    "link": "/users",
    "name": "user",
    "icon": "FaUsers",
    "subItems": [
      {
        "label": "Role",
        "link": "/role",
        "name": "role",
        "icon": "RiShieldUserFill"
      },
      {
        "label": "User",
        "link": "/user",
        "name": "user",
        "icon": "FaRegUser"
      },
    ],
    "isDefault": false
  },

  {
    "label": "Items",
    "link": "/items",
    "name": "product",
    "icon": "MdOutlineShoppingBag",
    "subItems": [
      {
        "label": "Products",
        "link": "/products",
        "name": "product",
        "icon": "MdOutlineInventory"
      },
      {
        "label": "Categories",
        "link": "/categories",
        "name": "product-category",
        "icon": "MdCategory"
      },
    ],
    "isDefault": false
  },
  {
    "label": "Support Plans",
    "link": "/support",
    "name": "support",
    "icon": "MdSupportAgent",
    "subItems": [
      {
        "label": "Group",
        "link": "/groups",
        "name": "support-group",
        "icon": "MdGroupWork"
      },
      {
        "label": "Checklist",
        "link": "/checklists",
        "name": "support-checklist",
        "icon": "VscChecklist"
      },
      {
        "label": "Plans",
        "link": "/plans",
        "name": "support-plan",
        "icon": "IoPaperPlaneOutline"
      },
    ],
    "isDefault": false
  },
  {
    "label": "Feedback",
    "link": "/feedback",
    "name": "feedback",
    "icon": "MdOutlineFeedback",
    "subItems": [
      {
        "label": "Link",
        "link": "/feedback-links",
        "icon": "FaLink"
      },
      {
        "label": "Feedbacks",
        "link": "/feedbacks",
        "icon": "VscChecklist"
      },
      {
        "label": "Settings",
        "link": "/feedback-settings",
        "icon": "IoSettingsOutline"
      },
    ],
    "isDefault": false
  },

  {
    "label": "Tasks",
    "link": "/tasks",
    "name": "task",
    "icon": "MdTaskAlt",
    "isDefault": false
  },
  {
    "label": "Tickets",
    "link": "/tickets",
    "name": "product_ticket",
    "icon": "BsClipboard2",
    "isDefault": false
  },

  {
    "label": "Field Visits",
    "link": "/field-visits",
    "name": "field_visit",
    "icon": "MdLocationPin",
    "isDefault": false
  },
  {
    "label": "Expenses",
    "link": "/expenses",
    "name": "expense",
    "icon": "PiMoneyWavy",
    "isDefault": false
  },
  {
    "label": "Renewals",
    "link": "/renewals",
    "name": "renewal",
    "icon": "LuRefreshCw",
    "isDefault": false
  },

  {
    "label": "Configurations",
    "icon": "GrDocumentConfig",
    "name": "configuration",
    "subItems": [
      {
        "label": "Localization",
        "link": "/localization",
        "name": "configuration",
        "icon": "MdOutlineLanguage"
      },
      {
        "label": "All Configurations",
        "link": "/configurations",
        "icon": "IoSettingsOutline"
      },
      {
        "label": "Industry Type",
        "link": "/industry-types",
        "name": "configuration",
        "icon": "LiaIndustrySolid"
      },
      {
        "label": "Company Type",
        "link": "/company-types",
        "name": "configuration",
        "icon": "FaBuildingColumns"
      },
      {
        "label": "Source Type",
        "link": "/source-type",
        "name": "configuration",
        "icon": "VscSourceControl"
      },
      {
        "label": "Payment Terms",
        "link": "/payment-terms",
        "name": "configuration",
        "icon": "MdOutlinePayment"
      },
      {
        "label": "Tax",
        "link": "/tax",
        "name": "configuration",
        "icon": "IoNewspaperOutline"
      },
      {
        "label": "Currency",
        "link": "/currency",
        "name": "configuration",
        "icon": "GrCurrency"
      },
      {
        "label": "General Settings",
        "link": "/general-settings",
        "name": "configuration",
        "icon": "IoSettingsOutline"
      },
      {
        "label": "Renewal Settings",
        "link": "/renewal-settings",
        "icon": "GrConfigure"
      },
      {
        "label": "Module Settings",
        "link": "/module-settings",
        "name": "configuration",
        "icon": "VscFileSubmodule"
      },
      {
        "label": "Departments",
        "link": "/departments",
        "name": "configuration",
        "icon": "RiOrganizationChart"
      },
      {
        "label": "Designations",
        "link": "/designations",
        "name": "configuration",
        "icon": "RiUserStarLine"
      },
      {
        "label": "System Logs",
        "link": "/system-logs",
        "name": "configuration",
        "icon": "MdHistory"
      }
    ],
    "isDefault": false
  }
]
