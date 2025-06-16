import UsersService from "../../services/UsersService";

export const fetchFormattedUsers = async () => {
    try {
        const response = await UsersService.list();
        if (response.status === 200) {
            const data = response?.data?.data || [];
            return data.map(user => ({
                value: user.id,
                label: `${user.name} - ${user.email}`,
            }));
        }

    } catch (error) {
        console.error('Error fetching users list in UserApiUtils', error);
    }
};