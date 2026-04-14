import Types "../types/contact";
import ContactLib "../lib/contact";
import List "mo:core/List";
import Time "mo:core/Time";

mixin (
  messages : List.List<Types.ContactMessage>,
) {
  public func submitContact(input : Types.ContactInput) : async Types.ContactMessage {
    let nextId = messages.size();
    ContactLib.submit(messages, nextId, input, Time.now());
  };

  public query func getContacts() : async [Types.ContactMessage] {
    ContactLib.listAll(messages);
  };
};
