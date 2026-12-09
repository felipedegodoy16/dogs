import Head from "../Helper/Head";
import useFetch from "../../Hooks/useFetch";
import React from "react";
import { GET_STATS } from "../../api";
import Loading from "../Helper/Loading";
import Error from "../Helper/Error";
import UserStatsGraphs from "./UserStatsGraphs";

const UserStats = () => {
  const { data, loading, error, request } = useFetch(
    "https://dogsapi.origamid.dev/json/api/user/stats",
  );

  React.useEffect(() => {
    async function getData() {
      const { url, options } = GET_STATS();
      await request(url, options);
    }
    getData();
  }, [request]);

  if (loading) return <Loading />;
  if (error) return <Error error={error} />;
  if (data)
    return (
      <section className="container">
        <Head
          title="Estatísticas"
          description="Estatísticas do usuário no site Dogs."
        />
        <UserStatsGraphs data={data} />
      </section>
    );
  else return null;
};

export default UserStats;
