//user roles
export const UserRolesEnum = {
  ADMIN: "admin",
  ANALYST: "analyst",
  VIEWER: "viewer",
};

export const AvailableUserRoles = Object.values(UserRolesEnum);

//types of income/finances
export const FinanceTypeEnum = {
  INCOME: "income",
  EXPENSE: "expense",
};

export const AvailableFinanceTypes = Object.values(FinanceTypeEnum);

//Finance categories
export const FinanceCategoryEnum = {
  SALARY: "salary",
  BUSINESS: "business",
  INVESTMENT: "investment",

  FOOD: "food",
  TRAVEL: "travel",
  ENTERTAINMENT: "entertainment",
  UTILITIES: "utilities",
  HEALTH: "health",

  OTHER: "other",
};

export const AvailableFinanceCategories = Object.values(FinanceCategoryEnum);

//user active status
export const UserStatusEnum = {
  ACTIVE: "active",
  INACTIVE: "inactive",
};

export const AvailableUserStatuses = Object.values(UserStatusEnum);