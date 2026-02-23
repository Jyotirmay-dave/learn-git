// User Authentication System
 
class UserAuth {
    constructor() {
        this.users = [];
        this.currentUser = null;
    }

    // Delete user account
    deleteUser(userId) {
        const index = this.users.findIndex(u => u.id === userId);
        if (index !== -1) {
            this.users.splice(index, 1);
            return true;
        }
        return false;
    }

    //logout is this
    logout(){
        return true;
    }
}
 
// Export the class
module.exports = UserAuth;