import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { concat, Observable, of } from 'rxjs';
import { catchError, tap, toArray } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
import { FeedItem, SiteFeed } from './dto/rss.dto';

@Injectable({
    providedIn: 'root'
})
export class RssService {

    RSS2JSON = `${environment.directusCustomServicesUrl}/rss2json?rss_url=`;

    constructor(private http: HttpClient) { }

    async refreshFeeds(feedItems: FeedItem[]): Promise<SiteFeed[]> {
        const requests$ = feedItems.map(feedItem => this.getNewPostsAndUpdateStore(feedItem.url));
    
        return concat(...requests$).pipe(toArray()).toPromise();
    }

    private getNewPostsAndUpdateStore(url: string): Observable<SiteFeed> {
        return this.http.get<SiteFeed>(encodeURI(`${this.RSS2JSON}${url}`));
    }
}