import { useDispatch, useSelector } from 'react-redux';

/**
 * hooks/index.js
 * ------------------------------------------------------------------
 * Centralizes the Redux hooks so every component imports from one
 * consistent path instead of react-redux directly.
 */
export const useAppDispatch = () => useDispatch();
export const useAppSelector = useSelector;
