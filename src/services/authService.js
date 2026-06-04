export const login = async (email, password) => {

  console.log(email);
  console.log(password);

  if (
    email === "admin@project.com" &&
    password === "admin@123"
  ) {

    localStorage.setItem("firstLogin", "true");

    return {
      success: true,
      firstLogin: true,
    };
  }

  const savedPassword = localStorage.getItem("adminPassword");

  if (
    email === "admin@project.com" &&
    password === savedPassword
  ) {

    localStorage.setItem("token", "admin-token");

    return {
      success: true,
      firstLogin: false,
    };
  }

  return {
    success: false,
  };
};