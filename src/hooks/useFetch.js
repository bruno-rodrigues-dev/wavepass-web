import { useCallback, useEffect, useRef, useState } from "react";
import { api } from "../services/api";

export function useFetch({ endpoint, method = "GET", body, autoFetch = true, auth = true }) {
    const [state, setState] = useState(null);
    const activeRequest = useRef(null);

    const request = useCallback(async (newBody, signal) => {
        try {
            const data = await api(endpoint, {
                method,
                body: newBody === undefined ? body : newBody,
                auth,
                signal,
            });
            return { data, error: null };
        } catch (error) {
            return { data: null, error };
        }
    }, [endpoint, method, body, auth]);

    const run = useCallback(async (payload) => {
        activeRequest.current?.abort();
        const controller = new AbortController();
        activeRequest.current = controller;

        const result = await request(payload, controller.signal);

        return controller.signal.aborted
            ? { data: null, error: null, aborted: true }
            : result;
    }, [request]);

    const saveResult = useCallback((result) => {
        if (!result.aborted) {
            setState({ request, ...result, isLoading: false });
        }
        return result;
    }, [request]);

    const refetch = useCallback((newBody) => {
        setState({ request, data: null, error: null, isLoading: true });
        return run(newBody).then(saveResult);
    }, [request, run, saveResult]);

    useEffect(() => {
        if (autoFetch) run().then(saveResult);
        return () => activeRequest.current?.abort();
    }, [autoFetch, run, saveResult]);

    const current = state?.request === request ? state : null;

    return {
        data: current?.data ?? null,
        error: current?.error ?? null,
        isLoading: current?.isLoading ?? autoFetch,
        refetch,
    };
}
