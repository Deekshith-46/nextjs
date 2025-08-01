'use client'

import { useEffect, useState } from "react";
import Card from "@/components/card";

const UsersPage = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    // Clear timeout if the component unmounts before the time ends
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
    <Card>
      {loading ? (
        <div>Loading...</div>
      ) : (
        <div>Users Page</div>
      )}
      </Card>
    </>
  );
};

export default UsersPage;
