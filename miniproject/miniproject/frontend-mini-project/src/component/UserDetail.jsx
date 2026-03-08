import { useState } from "react";
import Edit from "../assets/edit.svg";
import { getUser, updateUser } from "../api/api";
import { QueryClient, useQuery, useMutation } from "react-query";

function UserDetail() {
  const [phone, setPhone] = useState("");
  const [dep, setDep] = useState("");
  const [year, setYear] = useState("");
  const [role, setRole] = useState("");
  const [description, setDescription] = useState("");
  const [editMode, setEditMode] = useState("Edit profile");
  const [userDetails, setUserDetails] = useState();
  const queryClient = new QueryClient();
  const authData = JSON.parse(localStorage.getItem("auth"));
  const { isLoading, isError, error, data: user } = useQuery(
    ["user", authData.user._id],
    () => getUser(authData.user._id)
  );

  const updateUserMutation = useMutation(
    (userInfo) => updateUser(userInfo),
    {
      onSuccess: () => {
        setEditMode("Edit Mode");
        window.location.reload(); // Reload the page after successfully updating user data
      },
      onError: (error) => {
        console.error("Error updating user data:", error);
      }
    }
  );

  const handleSubmit = (event) => {
    event.preventDefault();
    const updatedUserData = {
      ...user,
      phone: phone || user.phone,
      year: year || user.year,
      dept: dep || user.dept,
      description: description || user.desc
    };

    updateUserMutation.mutate(updatedUserData);
  };

  if (isLoading) {
    return <div>Loading...</div>;
  } else if (isError) {
    return <div>Error: {error.message}</div>;
  } else {
    return (
      <div className="bg-zinc-50 px-8 py-8 relative">
        <div className="">
          <p className="block text-xl font-bold text-gray-700">{user?.fullname}</p>
        </div>
        <form>
          {/* <div className="mb-4">
            <input
              type="text"
              id="phone"
              value={phone}
              readOnly={editMode === "Edit profile" ? true : false}
              placeholder={user?.phone}
              onChange={(e) => setPhone(e.target.value)}
              className={
                editMode !== "Edit profile"
                  ? "mt-4 border border-gray-300 rounded-md p-2 max-w-lg min-w-32"
                  : "mt-4 max-w-lg text-gray-700 min-w-32 bg-transparent font-semibold border-none outline-none::placeholder text-gray-600"
              }
            />
          </div> */}

          <div className="flex flex-wrap gap-x-4">
            <div className="select-container mb-2">
              <select
                id="year"
                value={year}
                className={`sm:w-18 w-32 h-10 bg-transparent font-semibold::placeholder border-none outline-none ${
                  editMode !== "Edit profile" ? "" : "opacity-50 sm:w-18 pointer-events-none appearance-none"
                }`}
                onChange={(event) => setYear(event.target.value)}
                required
                disabled={editMode === "Edit profile" ? true : false}
              >
                <option value="">{user?.year + " Year"}</option>
                <option value="First">First</option>
                <option value="Second">Second</option>
                <option value="Third">Third</option>
                <option value="Fourth">Fourth</option>
              </select>
            </div>

            <div className="mb-2">
              <select
                id="class"
                className={`w-32 h-10 sm:w-18 bg-transparent font-semibold::placeholder border-none outline-none ${
                  editMode !== "Edit profile" ? "" : "opacity-50 sm:w-18 pointer-events-none appearance-none"
                }`}
                value={dep}
                disabled={editMode === "Edit profile" ? true : false}
                onChange={(event) => setDep(event.target.value)}
                required
              >
                <option value="">{user?.department}</option>
                <option value="CSA">CSA</option>
                <option value="CSB">CSB</option>
                <option value="CSC">CSC</option>
                <option value="CSBS">CSBS</option>
                <option value="ECA">ECA</option>
                <option value="ECB">ECB</option>
                <option value="EB">EB</option>
                <option value="ME">ME</option>
                <option value="EEE">EEE</option>
              </select>
            </div>
          </div>
          <div className="block text-xl font-bold text-gray-700">
            <h1>Bio</h1>
          </div>
          <div className="mb-4">
            <textarea
              id="description"
              rows="4"
              placeholder={user?.description}
              className={
                editMode !== "Edit profile"
                  ? "border border-gray-300 rounded-md p-2 w-full"
                  : "bg-transparent font-semibold::placeholder border-none outline-none w-full"
              }
              readOnly={editMode === "Edit profile" ? true : false}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            ></textarea>
          </div>
        </form>

        <button
          className="absolute top-8 right-8 md:top-8 md:right-32 bg-white text-black py-2 px-2 rounded border border-black hover:bg-gray-200"
          onClick={(e) => {
            editMode === "Edit profile" ? setEditMode("Save") : handleSubmit(e);
          }}
        >
          {editMode}
        </button>
      </div>
    );
  }
}

export default UserDetail;
