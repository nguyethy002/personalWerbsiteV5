// A picture in a post, on its own line: ![caption](/blog/folder/file.jpg)
// Only pictures from this site's own /blog folder are shown.
export const PICTURE = /^!\[([^\]]*)\]\((\/blog\/[\w./-]+)\)$/;
