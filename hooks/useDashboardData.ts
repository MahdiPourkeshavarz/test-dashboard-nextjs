import apiClient from "@/libs/apiClient";
import { User } from "@/types";
import { useQuery } from "@tanstack/react-query";

const fetchUsers = async (): Promise<User[]> => {
  await new Promise((resolve) => setTimeout(resolve, 500));

  const response = await apiClient.get<User[]>(
    "https://jsonplaceholder.typicode.com/users"
  );
  return response.data;
};

export const useDashboardData = () => {
  return useQuery<User[], Error>({
    queryKey: ["dashboardUsers"],
    queryFn: fetchUsers,
    staleTime: 1000 * 60 * 3, // 3 minutes
  });
};

export type { User };
