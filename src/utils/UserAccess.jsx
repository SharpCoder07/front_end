

/**
 * Check if the user has access to a specific module
 * @param {Object} user - The user object
 * @param {string} moduleName - The name of the module
 * @returns {boolean} - True if the user has access, false otherwise
 */
export const hasModuleAccess = (user, moduleName) => {
    if (!user) {
        return false;
    }
    if(user?.is_super_admin){
        return true;
    }
    // Check if the user has any roles
    const roleHasAccess = user.roles?.some(role =>
        role.roleModulePermissions?.some(rmp =>
            rmp.module?.name === moduleName
        )
    );

    // User-specific module access
    const userHasAccess = user.userModulePermissions?.some(ump =>
        ump.module?.name === moduleName
    );
    return roleHasAccess || userHasAccess;
}

/**
 * Check if the user has a specific permission for a module
 * @param {Object} user - The user object
 * @param {string} moduleName - The name of the module
 * @param {string} permissionName - The permission to check
 * @returns {boolean} - True if the user has the permission, false otherwise
 */
export const hasModulePermission = (user, moduleName, permissionName) => {
    if (!user) {
        return false;
    }
    if(user?.is_super_admin){
        return true;
    }
    // Role-based permission check
    const roleHasPermission = user.roles?.some(role =>
        role.roleModulePermissions?.some(rmp =>
            rmp.module?.name === moduleName &&
           ( rmp.permission?.name === permissionName)
        )
    );
    // User-specific permission check
    const userHasPermission = user.userModulePermissions?.some(ump =>
        ump.module?.name === moduleName &&
        ump.permission?.name === permissionName
    );

    return roleHasPermission || userHasPermission;
}