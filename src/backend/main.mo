import Types "types/contact";
import List "mo:core/List";
import ContactMixin "mixins/contact-api";

actor {
  let messages = List.empty<Types.ContactMessage>();

  include ContactMixin(messages);
};
