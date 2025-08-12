return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: 'white', paddingBottom: 30 }}>
      <GiftedChat
        messages={messages.filter((message, index, self) =>
          index === self.findIndex((t) => t._id === message._id)
        )}
        onSend={newMessages => onSend(newMessages) }
        user={{
          _id: 1,
        }}
        minInputToolbarHeight={40}
        messagesContainerStyle={{ backgroundColor: 'white' }}
        text={inputText}
        onInputTextChanged={text => setInputText(text)}
        placeholder={isInitialized ? (localum().Placeholder ) : localum().Loading}
        isTyping={isTyping}
        renderSend={props => <CustomSend {...props} disabled={!isInitialized || isLoading || isTyping} />}
        renderComposer={props => (
          <Composer
            {...props}
            text={inputText}
            textInputStyle={styles.textInputCentered}
            onTextChanged={text => setInputText(text)}
            disabled={!isInitialized || isLoading}
          />
        )}
        alwaysShowSend={true}
        renderBubble={renderBubble}
        renderTime={renderTime}
        renderMessageText={renderMessage}
        renderFooter={() => (
          <View>
            {isTyping && <RenderTyping />}
            <View style={styles.chatFooterWrapper}>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.chatCustomFooterContainer}>
                <TouchableOpacity
                  style={styles.chatCustomButton}
                  onPress={() => {
                    navigation.navigate('IdeasScreen');
                    setIsTyping(false);
                  }}
                >
                  <Text style={styles.chatCustomButtonText}>{localum().IdeaToAsk }</Text>
                </TouchableOpacity>
                {categories.map((category, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.chatCustomButton}
                    onPress={() => {
                      navigation.navigate('IdeasScreen', { initialCategory: category.id });
                      setIsTyping(false);
                    }}
                  >
                    <Text style={styles.chatCustomButtonText}>
                      {category.header}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </View>
        )}
        loadEarlier={true}
        onLoadEarlier={loadEarlierMessages}
        isLoadingEarlier={isLoadingEarlier}
        infiniteScroll
      />
      <CustomModal
        isVisible={resendModalVisible}
        onClose={() => setResendModalVisible(false)}
        position="bottom"
        text={localum().Resend }
        description={localum().NotSentDesc }
        onConfirm={handleResend}
        btnText={localum().ResendBtnText}
        onDelete={handleDelete}
        deleteBtnText={localum().DeleteBtnText }
      />
    </KeyboardAvoidingView>
  );


