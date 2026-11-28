
import { useQuery } from "@tanstack/react-query";
import { getUsers } from "../services/user.service";

function useUsers() {
  const {
    data,
    isLoading,
    error,
    isError,
    isSuccess,
    refetch,
  } = useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
  });

  return {
    users: data,
    isLoading,
    error,
    isError,
    isSuccess,
    refetch,
  };
}

export default useUsers;
