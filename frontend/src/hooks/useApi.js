import { useCallback, useEffect, useState } from "react";

export const useApi = (load) => {
  const [state, setState] = useState({ data: null, error: "" });
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let ignore = false; 

    load()
      .then((data) => !ignore && setState({ data, error: "" }))
      .catch((err) => !ignore && setState({ data: null, error: err.message }));

    return () => {
      ignore = true;
    };
  }, [load, version]);

  const reload = useCallback(() => setVersion((current) => current + 1), []);

  return { ...state, loading: !state.data && !state.error, reload };
};