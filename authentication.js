if (user && user.isAuthenticated && user.role === "admin") {
    console.log("Access granted");
} else {
    console.log("Access denied");
}
