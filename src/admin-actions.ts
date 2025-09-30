import { LitElement, html, css } from "lit";
import { customElement, property, state } from "lit/decorators.js"



@customElement("admin-actions")

export class AdminActions extends LitElement {
@property() token?: string
@state() agentList = []
async getAgents(){const myHeaders = new Headers();
myHeaders.append("Content-Type", "application/json");
myHeaders.append("Accept", "application/json");
myHeaders.append("Authorization", "Bearer NDg5OWU0Y2ItNjU3MC00NzYzLTkyY2MtNzYzYmY2NTdjNWIzNDJiNGQyMWUtNzJk_P0A1_e56f00d4-98d8-4b62-a165-d05a41243d98");

const raw = JSON.stringify({
  "query": "query ActiveAgents($from:Long! $to:Long! $filter:AgentSessionFilters $extFilter:AgentSessionSpecificFilters $pagination:Pagination){agentSession(from:$from to:$to filter:$filter extFilter:$extFilter pagination:$pagination){agentSessions{isActive agentId agentName startTime}pageInfo{endCursor hasNextPage}intervalInfo{interval timezone}}}",
  "variables": {
    "from": `${Date.now() - 86400000}`,
    "to": `${Date.now()}`,
    "filter": {
      "and": [
        {
          "isActive": {
            "equals": true
          }
        },
        {
          "channelInfo": {
            "channelType": {
              "equals": "telephony"
            }
          }
        }
      ]
    },
    "extFilter": {},
    "pagination": {}
  }
});

const requestOptions : object= {
  method: "POST",
  headers: myHeaders,
  body: raw,
  redirect: "follow"
};

try {
  const response = await fetch("https://api.wxcc-us1.cisco.com/search", requestOptions);
  const result = await response.json();
  this.agentList = result.data.agentSession.agentSessions;
  console.log(result)
} catch (error) {
  console.error(error);
};}

    static styles = [
        css`
            :host {
                display: block;
            }
        `
    ];

    render() {
        return html`
        
        <h1 class="title">Admin Actions</h1>
        <div>
            <button @click=${this.getAgents}>Refresh Agent List</button>
        </div>
            <table>
                <thead>
                    <th>Agent Name</th>
                    <th>Team</th>
                    <th>Log in Time</th>
                    <th>Status</th>
                    <th>Time in Status</th>
                </thead>

                    ${this.agentList?.map((t: any) => html`
         <tbody>
            <td>${t.agentName}</td>
            <td>${new Date(t.startTime).toLocaleString()}</td>
            <td>${new Date(Date.now() - t.channelInfo[0].lastActivityTime).toISOString().slice(11, -5)}</td>
         </tbody>
    `)}


            </table>
        
        
        
        
        `;
    }
}

declare global {
    interface HTMLElementTagNameMap {
        "admin-actions": AdminActions;
    }
}
