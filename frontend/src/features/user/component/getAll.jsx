import useUsers from "../hooks/useUsers";

function GetAllUsers() {
  const { users, isLoading, error } = useUsers();

  if (isLoading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <p className="text-sm text-gray-500">Chargement des utilisateurs...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-red-600">
        Erreur : {error.message}
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6">

      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Gestion des utilisateurs
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Consultez et gérez les comptes de votre plateforme.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg bg-[#73866D]/10 px-4 py-2">
          <span className="text-sm font-medium text-[#5f7259]">
            Total utilisateurs
          </span>
          <span className="text-lg font-bold text-[#5f7259]">
            {users?.length || 0}
          </span>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

        <div className="border-b border-gray-100 px-6 py-4">
          <h2 className="font-semibold text-gray-800">
            Liste des comptes
          </h2>
        </div>

        {users?.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
                <tr>
                  <th className="px-6 py-4 font-semibold">Utilisateur</th>
                  <th className="px-6 py-4 font-semibold">Email</th>
                  <th className="px-6 py-4 font-semibold">Rôle</th>
                  <th className="px-6 py-4 text-center font-semibold">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {users.map((user) => (
                  <tr
                    key={user._id}
                    className="transition hover:bg-gray-50"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#73866D]/15 font-semibold text-[#5f7259]">
                          {user.name?.charAt(0).toUpperCase()}
                        </div>
                        <span className="font-medium text-gray-800">
                          {user.name}
                        </span>
                      </div>
                    </td>

                    <td className="px-6 py-4 text-sm text-gray-600">
                      {user.email}
                    </td>

                    <td className="px-6 py-4">
                      <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                        user.role === "Admin"
                          ? "bg-purple-100 text-purple-700"
                          : user.role === "Gestionnaire"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-green-100 text-green-700"
                      }`}>
                        {user.role}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex justify-center gap-3">
                        <button
                          type="button"
                          className="text-sm font-medium text-[#73866D] transition hover:text-[#5f7259]"
                        >
                          Modifier
                        </button>

                        <button
                          type="button"
                          className="text-sm font-medium text-red-500 transition hover:text-red-700"
                        >
                          Désactiver
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="py-16 text-center">
            <p className="font-medium text-gray-700">
              Aucun utilisateur trouvé
            </p>
            <p className="mt-1 text-sm text-gray-400">
              Les comptes créés apparaîtront ici.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default GetAllUsers;