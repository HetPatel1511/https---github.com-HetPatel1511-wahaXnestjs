export declare class PageQueryDto {
    page?: number;
    size?: number;
}
export declare const toSkipTake: (q: PageQueryDto) => {
    skip: number;
    take: number;
};
