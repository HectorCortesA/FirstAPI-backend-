import { DiaryEntry } from "../type.js";
import diaryData from "./diaries";

const diaries: Array<DiaryEntry> = diaryData;
//const diaries: Array<DiaryEntry> = diaryData as Array<DiaryEntry>; // Serción de tipos.
//

export const getEntries = () => diaries;

export const addEntries = () => null;
